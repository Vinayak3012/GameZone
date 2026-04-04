const { Pool } = require("pg");

require("dotenv").config();

let pool;

if (!global.pool) {
  global.pool = new Pool({
    connectionString: process.env.DB_URL,
    ssl: { rejectUnauthorized: false },
  });
}

pool = global.pool;

module.exports = pool;
