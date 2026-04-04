require("dotenv").config();

require("http")
  .createServer((req, res) => res.end("Worker running"))
  .listen(10000);

const { Worker } = require("bullmq");
const IORedis = require("ioredis");
const pool = require("./config/db");

const connection = new IORedis(process.env.REDIS_URL, {
  maxRetriesPerRequest: null,
});

const worker = new Worker(
  "tasks",
  async (job) => {
    //task-1
    if (job.name === "update-streak-changes") {
      const { user_id } = job.data;
      let user = await pool.query(
        "SELECT id, streak_count, longest_streak, last_played FROM users WHERE id = $1",
        [user_id],
      );

      const now = new Date();

      const lastPlayed = user.rows[0].last_played
        ? new Date(user.rows[0].last_played)
        : null;

      const today = now.toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata",
      });

      const last = lastPlayed
        ? new Date(lastPlayed).toLocaleDateString("en-CA", {
            timeZone: "Asia/Kolkata",
          })
        : null;

      let diff = null;

      if (last) {
        diff = (new Date(today) - new Date(last)) / (1000 * 60 * 60 * 24);
      }

      let newStreak;

      if (!last || diff > 1) {
        newStreak = 1;
      } else {
        newStreak = user.rows[0].streak_count + 1;
      }

      const newLongest = Math.max(newStreak, user.rows[0].longest_streak);

      await pool.query(
        "UPDATE users SET streak_count = $1, longest_streak = $2 WHERE id = $3",
        [newStreak, newLongest, user.rows[0].id],
      );
      console.log("done1");
    }

    //task-2
    if (job.name === "update-stats") {
      const { user_id } = job.data;
      const [sum_avg, solve_count, isExist] = await Promise.all([
        pool.query(
          "SELECT AVG(time_taken), SUM(score) FROM daily_challenge_scores WHERE user_id =($1)",
          [user_id],
        ),
        pool.query(
          "SELECT COUNT(*) FROM daily_challenge_scores WHERE user_id =($1) AND is_fully_completed=($2)",
          [user_id, true],
        ),
        pool.query(
          "SELECT * FROM user_stats_daily_challenges WHERE user_id =($1)",
          [user_id],
        ),
      ]);

      if (isExist.rows.length === 0) {
        await pool.query(
          "INSERT INTO user_stats_daily_challenges(user_id, puzzle_solve_count, avg_solve_time, total_points) VALUES ($1, $2, $3, $4)",
          [
            user_id,
            parseInt(solve_count.rows[0].count),
            parseFloat(sum_avg.rows[0].avg),
            parseInt(sum_avg.rows[0].sum),
          ],
        );
      } else {
        await pool.query(
          "UPDATE user_stats_daily_challenges SET puzzle_solve_count=($1), avg_solve_time=($2),total_points=($3) WHERE user_id =($4)",
          [
            parseInt(solve_count.rows[0].count),
            parseFloat(sum_avg.rows[0].avg),
            parseInt(sum_avg.rows[0].sum),
            user_id,
          ],
        );
      }
      const now = new Date();
      await pool.query("UPDATE users SET last_played=($1) WHERE id=($2)", [
        now,
        user_id,
      ]);

      console.log("done2");
    }
  },
  {
    connection: connection,
    concurrency: 5,
  },
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.log(`Job ${job.id} failed`, err);
});
