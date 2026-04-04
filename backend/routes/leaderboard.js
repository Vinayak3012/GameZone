const express = require("express");
const Router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const { verifyUser } = require("../middlewares/user");
const { validatePaginationInput } = require("../middlewares/verifyInput");

const {
  daily,
  overallTotalPoints,
  overallAvgTime,
} = require("../controllers/leaderboard");


Router.get("/daily", verifyUser, validatePaginationInput, wrapAsync(daily));
//weekly
//monthly
//yearly

Router.get(
  "/overall-total-points",
  verifyUser,
  validatePaginationInput,
  wrapAsync(overallTotalPoints),
);

Router.get(
  "/overall-avg-time",
  verifyUser,
  validatePaginationInput,
  wrapAsync(overallAvgTime),
);

module.exports = Router;
