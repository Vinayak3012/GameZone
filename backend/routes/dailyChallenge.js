const express = require("express");
const Router = express.Router();
const wrapAsync = require("../utils/wrapAsync");

const { generate } = require("../controllers/dailyChallenge");

Router.get("/generate", wrapAsync(generate));

module.exports = Router;
