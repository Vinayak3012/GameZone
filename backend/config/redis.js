const { createClient } = require("redis");

const redis = createClient({
  url: "redis://127.0.0.1:6379", // default local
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
