require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

//utils
const ExpressError = require("./utils/expressError");
const pool = require("./config/db");

//routes
const userRoutes = require("./routes/user");
const leaderboardRoutes = require("./routes/leaderboard");
const dailyChallengeRoutes = require("./routes/dailyChallenge");

let corsOption = {
  origin: "https://project-o5790.vercel.app", // Allow only requests from this origin
  methods: "GET,POST,PUT,PATCH", // Allow only these methods
  allowedHeaders: ["Content-Type", "Authorization"], // Allow only these headers
};

//middlewares
app.use(cors(corsOption));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to GameZone API!" });
});

app.use("/api/", userRoutes);
app.use("/api/leaderboards/", leaderboardRoutes);
app.use("/api/daily-challenges/", dailyChallengeRoutes);

app.use((req, res, next) => {
  return next(new ExpressError(404, "Route Not Found!"));
});

app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something Went Wrong" } = err;
  console.log(err);
  res.status(statusCode).json({ status: "failure", message: message });
});

module.exports = app;
