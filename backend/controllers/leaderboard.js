const pool = require("../config/db");
const redis = require("../config/redis");

const daily = async (req, res) => {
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
    await redis.set(cacheKey, JSON.stringify(leaderboard), {
      EX: 60,
    }); // Cache expires in 1 minute
  }

  res.status(200).json({ status: "success", leaderboard: leaderboard });
};

const overallTotalPoints = async (req, res) => {
  const { page, limit } = req.paginationData;
  const OFFSET = (page - 1) * limit; //number of item per page
  let leaderboard;
  let cacheKey = `overallTotalPointsLeaderboard:page=${page}:limit=${limit}`;
  const cachedData = await redis.get(cacheKey);

  if (cachedData) {
    leaderboard = JSON.parse(cachedData);
  } else {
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

    await redis.set(cacheKey, JSON.stringify(leaderboard), {
      EX: 60,
    });
  }

  res.status(200).json({ status: "success", leaderboard: leaderboard });
};

const overallAvgTime = async (req, res) => {
  const { page, limit } = req.paginationData;

  const OFFSET = (page - 1) * limit;

  let leaderboard;
  let cacheKey = `overallAvgTimeLeaderboard:page=${page}:limit=${limit}`;
  const cachedData = await redis.get(cacheKey);

  if (cachedData) {
    leaderboard = JSON.parse(cachedData);
  } else {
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
    await redis.set(cacheKey, JSON.stringify(leaderboard), {
      EX: 60,
    });
  }

  res.status(200).json({ status: "success", leaderboard: leaderboard });
};

module.exports = { daily, overallTotalPoints, overallAvgTime };
