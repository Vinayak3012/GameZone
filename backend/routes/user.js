const express = require("express");
const Router = express.Router();
const pool = require("../config/db");

const { verifyUser } = require("../middlewares/user");

Router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM users");
  res.status(200).json(result.rows);
});

Router.post("/register", verifyUser, async (req, res) => {
  try {
    const user = req.user;
    await pool.query("INSERT INTO users(firebase_uid) VALUES ($1)", [user.uid]);
    return res
      .status(201)
      .json({ status: "success", message: "User Registered Successfully!" });
  } catch (err) {
    console.log(err);
    return res
      .status(401)
      .json({ status: "failure", message: "Authentication Failure" });
  }
});

Router.post("/dailyScore", verifyUser, async (req, res) => {
  const { score, timeUsed, puzzle_id } = req.body;
  //store in database but first check today date entry exist for not
  const date = new Date();
  const formattedDate = date.toISOString().split("T")[0]; // Displays as YYYY-MM-DD

  try {
    const user = await pool.query(
      "SELECT * FROM users WHERE firebase_uid = ($1)",
      [req.user.uid],
    );
    // console.log("user from database", user.rows[0]);

    const isExist = await pool.query(
      "SELECT * FROM daily_challenge_scores WHERE user_id =($1) AND play_date=($2)",
      [user.rows[0].id, formattedDate],
    ); 

    if (!isExist.rows[0]) {
      const result = await pool.query(
        "INSERT INTO daily_challenge_scores(user_id, play_date, puzzle_id, score, time_taken) VALUES ($1, $2, $3, $4, $5)",
        [user.rows[0].id, formattedDate, puzzle_id, score, timeUsed],
      );
      console.log("no", result);
    } else {
      return res
        .status(409)
        .json({ status: "failure", message: "Your Daily Attempt is over!" });
    }
  } catch (err) {
    console.log("database error", err);
    return res
      .status(500)
      .json({ status: "failure", message: "Something went wrong!" });
  }
  return res.status(201).json({
    status: "success",
    message: "Daily Challenge Data stores successfully",
  });
});

module.exports = Router;
