const express = require("express");
const Router = express.Router();
const pool = require("../config/db");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/expressError");
const { verifyUser } = require("../middlewares/user");
const { getDailyPuzzle } = require("../utils/dailyFivePuzzleGenerator");
const { v4: uuidv4 } = require("uuid");

// overall-total-points
// overall-avg-time

Router.get(
  "/generate",
  wrapAsync(async (req, res) => {
    const now = new Date();
    const today = now.toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

    const result = await pool.query(
      "SELECT * FROM daily_challenges WHERE challenge_date=($1)",
      [today],
    );

    let dailyPuzzleData = {
      daily_puzzle_id: result.rows[0]?.daily_puzzle_id,
      puzzles: result.rows[0]?.puzzles.puzzles,
    };

    if (result.rows.length === 0) {
      //generate new daily puzzle and store in db
      const daily_puzzle_id = `DP${uuidv4()}`;
      dailyPuzzleData = getDailyPuzzle();
      await pool.query(
        "INSERT INTO daily_challenges(daily_puzzle_id, challenge_date,puzzles) VALUES ($1, $2, $3)",
        [daily_puzzle_id, today, dailyPuzzleData],
      );

      //send new generate daily puzzle to client
      dailyPuzzleData.daily_puzzle_id = daily_puzzle_id;
      dailyPuzzleData.puzzles = dailyPuzzleData.puzzles;
    }

    res
      .status(200)
      .json({ status: "success", dailyPuzzleData: dailyPuzzleData });
  }),
);

module.exports = Router;
