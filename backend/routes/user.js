const express = require("express");
const Router = express.Router();
const pool = require("../config/db");
const admin = require("../config/firebase");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/expressError");
const { verifyUser } = require("../middlewares/user");
const { validateDailyScoreInput } = require("../middlewares/verifyInput");
const redis = require("../config/redis");

Router.post(
  "/register",
  verifyUser,
  wrapAsync(async (req, res) => {
    const user = req.user;
    const userRecord = await admin.auth().getUser(user.uid);

    let result = await pool.query(
      "SELECT * FROM USERS WHERE firebase_uid=($1)",
      [user.uid],
    );

    if (result.rows.length === 0) {
      await pool.query(
        "INSERT INTO users(firebase_uid, username) VALUES ($1, $2)",
        [user.uid, userRecord.displayName],
      );
    } else {
      return res
        .status(201)
        .json({ status: "failure", message: "User Registered Successfully!" });
    }

    return res
      .status(201)
      .json({ status: "success", message: "User Already Registered!" });
  }),
);

Router.post(
  "/daily-score",
  verifyUser,
  validateDailyScoreInput,
  wrapAsync(async (req, res) => {
    const { score, timeUsed, puzzle_id, isFullyCompleted } = req.DailyScoreData;
    // store in database but first check today date entry exist for not
    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

    const user = await pool.query(
      "SELECT * FROM users WHERE firebase_uid = ($1)",
      [req.user.uid],
    );

    if (user.rows.length === 0) {
      throw new ExpressError(404, "User not found");
    }

    const isExist = await pool.query(
      "SELECT * FROM daily_challenge_scores WHERE user_id =($1) AND play_date=($2)",
      [user.rows[0].id, formattedDate],
    );

    if (isExist.rows.length === 0) {
      await pool.query(
        "INSERT INTO daily_challenge_scores(user_id, play_date, puzzle_id, score, time_taken, is_fully_completed) VALUES ($1, $2, $3, $4, $5, $6)",
        [
          user.rows[0].id,
          formattedDate,
          puzzle_id,
          score,
          timeUsed,
          isFullyCompleted,
        ],
      );
      //____rest of work___
      await handleStreakChanges(user.rows[0].id);
      await handleAllDataChanges(user.rows[0].id);
    } else {
      return res.status(200).json({
        status: "failure",
        message: "Your Daily Attempt is over!",
      });
    }
    return res.status(201).json({
      status: "success",
      message: "Daily Challenge Data stores successfully",
    });
  }),
);

const handleStreakChanges = async (user_id) => {
  let user = await pool.query(
    "SELECT id, streak_count, longest_streak, last_played FROM users WHERE id = $1",
    [user_id],
  );

  const now = new Date();

  const lastPlayed = user.rows[0].last_played
    ? new Date(user.rows[0].last_played)
    : null;

  const today = now.toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata",
  });

  const last = lastPlayed
    ? new Date(lastPlayed).toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata",
      })
    : null;

  let diff = null;

  if (last) {
    diff = (new Date(today) - new Date(last)) / (1000 * 60 * 60 * 24);
  }

  let newStreak;

  if (!last || diff > 1) {
    newStreak = 1;
  } else {
    newStreak = user.rows[0].streak_count + 1;
  }

  const newLongest = Math.max(newStreak, user.rows[0].longest_streak);

  await pool.query(
    "UPDATE users SET streak_count = $1, longest_streak = $2, last_played = $3 WHERE id = $4",
    [newStreak, newLongest, now, user.rows[0].id],
  );

  console.log("done");
};

const handleAllDataChanges = async (user_id) => {
  const [sum_avg, solve_count, isExist] = await Promise.all([
    pool.query(
      "SELECT AVG(time_taken), SUM(score) FROM daily_challenge_scores WHERE user_id =($1)",
      [user_id],
    ),
    pool.query(
      "SELECT COUNT(*) FROM daily_challenge_scores WHERE user_id =($1) AND is_fully_completed=($2)",
      [user_id, true],
    ),
    pool.query(
      "SELECT * FROM user_stats_daily_challenges WHERE user_id =($1)",
      [user_id],
    ),
  ]);

  if (isExist.rows.length === 0) {
    await pool.query(
      "INSERT INTO user_stats_daily_challenges(user_id, puzzle_solve_count, avg_solve_time, total_points) VALUES ($1, $2, $3, $4)",
      [
        user_id,
        parseInt(solve_count.rows[0].count),
        parseFloat(sum_avg.rows[0].avg),
        parseInt(sum_avg.rows[0].sum),
      ],
    );
  } else {
    await pool.query(
      "UPDATE user_stats_daily_challenges SET puzzle_solve_count=($1), avg_solve_time=($2),total_points=($3) WHERE user_id =($4)",
      [
        parseInt(solve_count.rows[0].count),
        parseFloat(sum_avg.rows[0].avg),
        parseInt(sum_avg.rows[0].sum),
        user_id,
      ],
    );
  }
  const now = new Date();
  await pool.query("UPDATE users SET last_played=($1) WHERE id=($2)", [
    now,
    user_id,
  ]);
};

//handle active days and last_played
Router.patch(
  "/daily-activity-changes",
  verifyUser,
  wrapAsync(async (req, res) => {
    const now = new Date();

    let user;

    const cacheKey = `profile_${req.user.uid}`;
    const cachedData = await redis.get(cacheKey);

    if (cachedData) {
      user = JSON.parse(cachedData);
    } else {
      user = await pool.query("SELECT * FROM users WHERE firebase_uid = ($1)", [
        req.user.uid,
      ]);
      await redis.set(cacheKey, JSON.stringify(user), "EX", 60); // Cache for 60 seconds
    }

    if (user.rows.length === 0) {
      throw new ExpressError(404, "User not found");
    }
    const lastPlayed = user.rows[0].last_played;

    if (!lastPlayed || lastPlayed.toDateString() !== now.toDateString()) {
      await pool.query(
        "UPDATE users SET total_active_days =($1), last_played=($2) WHERE id=($3)",
        [user.rows[0].total_active_days + 1, now, user.rows[0].id],
      );
    } else {
      return res.status(200).json({
        status: "failure",
        message: "Your Login Streak is already updated",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "Daily Login streak updated successfully",
    });
  }),
);

Router.get("/profile", verifyUser, async (req, res) => {
  let profile = {};

  let cacheKey = `Profile_${req.user.uid}`;
  let cachedData = await redis.get(cacheKey);

  if (cachedData) {
    console.log("Cache hit");
    profile = JSON.parse(cachedData);
  } else {
    let user = await pool.query(
      "SELECT * FROM users WHERE firebase_uid = ($1)",
      [req.user.uid],
    );

    // let user = await pool.query("SELECT id,username FROM users WHERE id=1");
    let userDailyChallengeInfo = await pool.query(
      "SELECT play_date,puzzle_id,score,time_taken,is_fully_completed FROM daily_challenge_scores WHERE user_id=($1) ORDER BY play_date DESC",
      [user.rows[0].id],
    );

    if (userDailyChallengeInfo.rows.length === 0) {
      return res.status(200).json({
        status: "failure",
        message: "You have to play at least one Daily Challenge",
      });
    }

    //high level
    let result2 = await pool.query(
      "SELECT (SELECT COUNT(daily_puzzle_id) FROM daily_challenges) AS count, (SELECT json_build_object('total_points', total_points, 'avg_solve_time', avg_solve_time, 'puzzle_solve_count', puzzle_solve_count) FROM user_stats_daily_challenges WHERE user_id=($1)) as user_stats",
      [user.rows[0].id],
    );

    profile = {
      userId: user.rows[0].id,
      username: user.rows[0].username,
      totalActiveDays: user.rows[0].total_active_days,
      currentStreak: user.rows[0].streak_count,
      longestStreak: user.rows[0].longest_streak,
      totalPoints: result2.rows[0].user_stats.total_points,
      avgTime: result2.rows[0].user_stats.avg_solve_time,
      puzzleSolvedCount: result2.rows[0].user_stats.puzzle_solve_count,
      totalPuzzleCount: Number(result2.rows[0].count),
      userPlayedPuzzleActivity:
        userDailyChallengeInfo.rows.length > 0
          ? userDailyChallengeInfo.rows
          : [],
    };

    console.log("Cache miss");
    await redis.set(cacheKey, JSON.stringify(profile), "EX", 60); // Cache for 60 seconds
  }
  console.log("profile", profile);

  res.status(200).json({ status: "success", profile: profile });
});

module.exports = Router;
