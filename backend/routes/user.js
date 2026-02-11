const express = require("express");
const Router = express.Router();
const pool = require("../config/db");

Router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM users");
  res.status(200).json(result.rows);
});

module.exports = Router;
