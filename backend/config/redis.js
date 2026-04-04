require("dotenv").config();
const { createClient } = require("redis");

const redis = createClient({
  url: process.env.REDIS_URL, 
});

redis.on("error", (err) => console.log("Redis Error", err));

async function connectRedis() {
  try {
    await redis.connect();
  } catch (error) {
    console.error("Error connecting to Redis:", error);
  }
}

connectRedis();

module.exports = redis;
