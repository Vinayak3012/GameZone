const express = require("express");
const Router = express.Router();
const pool = require("../config/db");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/expressError");
const { verifyUser } = require("../middlewares/user");
const { getDailyPuzzle } = require("../utils/dailyFivePuzzleGenerator");
const { v4: uuidv4 } = require("uuid");
const redis = require("../config/redis");

// overall-total-points
// overall-avg-time

Router.get(
  "/generate",
  wrapAsync(async (req, res) => {
    const now = new Date();
    const today = now.toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

    let data;
    let cacheKey = `dailyPuzzle:${today}`;
    let cachedData = await redis.get(cacheKey);

    if (cachedData) {
      data = JSON.parse(cachedData);
    }
    if (!cachedData) {
      const result = await pool.query(
        "SELECT * FROM daily_challenges WHERE challenge_date=($1)",
        [today],
      );

      data = {
        daily_puzzle_id: result.rows[0]?.daily_puzzle_id,
        puzzles: result.rows[0]?.puzzles.puzzles,
      };

      if (result.rows.length === 0) {
        //generate new daily puzzle and store in db
        const daily_puzzle_id = `DP${uuidv4()}`;
        data = getDailyPuzzle();
        await pool.query(
          "INSERT INTO daily_challenges(daily_puzzle_id, challenge_date,puzzles) VALUES ($1, $2, $3)",
          [daily_puzzle_id, today, data.puzzles],
        );

        //send new generate daily puzzle to client
        data.daily_puzzle_id = daily_puzzle_id;
        data.puzzles = data.puzzles;
      }

      await redis.set(cacheKey, JSON.stringify(data), "EX", 24 * 60 * 60); // Cache for 24 hours
    }

    res.status(200).json({ status: "success", dailyPuzzleData: data });
  }),
);

module.exports = Router;
