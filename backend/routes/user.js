const express = require("express");
const Router = express.Router();

const wrapAsync = require("../utils/wrapAsync");

const { verifyUser } = require("../middlewares/user");
const { validateDailyScoreInput } = require("../middlewares/verifyInput");

const {
  register,
  dailyScore,
  dailyActivity,
  profile,
} = require("../controllers/user");

Router.post("/register", verifyUser, wrapAsync(register));

Router.post(
  "/daily-score",
  verifyUser,
  validateDailyScoreInput,
  wrapAsync(dailyScore),
);

//handle active days and last_played
Router.patch("/daily-activity-changes", verifyUser, wrapAsync(dailyActivity));

Router.get("/profile", verifyUser, wrapAsync(profile));

module.exports = Router;
