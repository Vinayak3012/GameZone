const express = require("express");
const Router = express.Router();
const pool = require("../config/db");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/expressError");
const { verifyUser } = require("../middlewares/user");
const { validatePaginationInput } = require("../middlewares/verifyInput");
const redis = require("../config/redis");

// overall-total-points
// overall-avg-time
Router.get(
  "/daily",
  verifyUser,
  validatePaginationInput,
  wrapAsync(async (req, res) => {
    const { page, limit } = req.paginationData;
    const OFFSET = (page - 1) * limit;
    //daily
    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

    let leaderboard;

    const cacheKey = `dailyLeaderboard:${formattedDate}:page=${page}:limit=${limit}`;
    const cachedData = await redis.get(cacheKey);

    if (cachedData) {
      leaderboard = JSON.parse(cachedData);
      console.log("Data retrieved from Redis daily leaderboard cache");
    } else {
      //parallel query passing because both query are independent of each other and we can save time by executing them parallel instead of sequentially
      const [dailyScores, metaData] = await Promise.all([
        pool.query(
          `SELECT users.username,daily_challenge_scores.score,daily_challenge_scores.time_taken
      FROM daily_challenge_scores INNER JOIN users
      ON daily_challenge_scores.user_id = users.id
      WHERE play_date = ($1)
      ORDER BY daily_challenge_scores.score DESC, daily_challenge_scores.time_taken
      OFFSET ($2)
      LIMIT ($3)`,
          [formattedDate, OFFSET, limit],
        ),
        pool.query(
          `
        SELECT COUNT(*) as total_records
        FROM daily_challenge_scores WHERE play_date = ($1)
      `,
          [formattedDate],
        ),
      ]);

      let totalRecords = parseInt(metaData.rows[0].total_records);
      let totalPages = Math.ceil(totalRecords / limit);

      leaderboard = {
        data: dailyScores.rows,
        page: page,
        limit: limit,
        totalPages: totalPages,
        totalRecords: totalRecords,
      };
      await redis.set(cacheKey, JSON.stringify(leaderboard), "EX", 60); // Cache expires in 1 minute
      console.log("Data stored in Redis cache daily leaderboard");
    }

    res.status(200).json({ status: "success", leaderboard: leaderboard });
  }),
);

//weekly
//monthly
//yearly

Router.get(
  "/overall-total-points",
  verifyUser,
  validatePaginationInput,
  wrapAsync(async (req, res) => {
    const { page, limit } = req.paginationData;
    const OFFSET = (page - 1) * limit; //number of item per page
    let leaderboard;
    let cacheKey = `OverallTotalPointsLeaderboard:page=${page}:limit=${limit}`;
    const cachedData = await redis.get(cacheKey);

    if (cachedData) {
      console.log(
        "Cache Hit: Fetching overall total points leaderboard from cache",
      );
      leaderboard = JSON.parse(cachedData);
    } else {
      console.log(
        "Cache Miss: Fetching overall total points leaderboard from database",
      );
      const [overallTotalPoints, metaData] = await Promise.all([
        pool.query(
          `
         SELECT users.username, user_stats_daily_challenges.total_points
        FROM user_stats_daily_challenges
        INNER JOIN users 
        ON user_stats_daily_challenges.user_id = users.id
        ORDER BY user_stats_daily_challenges.total_points DESC
        OFFSET ($1)
        LIMIT ($2)`,
          [OFFSET, limit],
        ),
        pool.query(`
        SELECT COUNT(*) as total_records
        FROM user_stats_daily_challenges
      `),
      ]);
      let totalRecords = parseInt(metaData.rows[0].total_records);
      let totalPages = Math.ceil(totalRecords / limit);

      leaderboard = {
        data: overallTotalPoints.rows,
        page: page,
        limit: limit,
        totalPages: totalPages,
        totalRecords: totalRecords,
      };

      await redis.set(
        cacheKey,
        JSON.stringify(leaderboard),
        60, // Cache expires in 10 minutes
      );
    }

    res.status(200).json({ status: "success", leaderboard: leaderboard });
  }),
);

Router.get(
  "/overall-avg-time",
  verifyUser,
  validatePaginationInput,
  wrapAsync(async (req, res) => {
    const { page, limit } = req.paginationData;

    const OFFSET = (page - 1) * limit;

    let leaderboard;
    let cacheKey = `overallAvgTimeLeaderboard:page=${page}:limit=${limit}`;
    const cachedData = await redis.get(cacheKey);

    if (cachedData) {
      console.log(
        "Cache Hit: Fetching overall average time leaderboard from cache",
      );
      leaderboard = JSON.parse(cachedData);
    } else {
      console.log(
        "Cache Miss: Fetching overall average time leaderboard from database",
      );

      const [overallAvgTime, metaData] = await Promise.all([
        pool.query(
          `SELECT users.username, user_stats_daily_challenges.puzzle_solve_count, user_stats_daily_challenges.avg_solve_time
          FROM user_stats_daily_challenges INNER JOIN users
          ON user_stats_daily_challenges.user_id = users.id 
          ORDER BY user_stats_daily_challenges.puzzle_solve_count DESC, user_stats_daily_challenges.avg_solve_time
          OFFSET ($1)
          LIMIT ($2)`,
          [OFFSET, limit],
        ),
        pool.query(`
        SELECT COUNT(*) as total_records
        FROM user_stats_daily_challenges INNER JOIN users
        ON user_stats_daily_challenges.user_id = users.id 
      `),
      ]);

      let totalRecords = parseInt(metaData.rows[0].total_records);
      let totalPages = Math.ceil(totalRecords / limit);

      leaderboard = {
        data: overallAvgTime.rows,
        page: page,
        limit: limit,
        totalPages: totalPages,
        totalRecords: totalRecords,
      };
      await redis.set(
        cacheKey,
        JSON.stringify(leaderboard),
        60, // Cache expires in 10 minutes
      );
    }

    res.status(200).json({ status: "success", leaderboard: leaderboard });
  }),
);

module.exports = Router;
