import { useState, useEffect } from "react";
import GameUI from "../components/dailyChallenges/GameUi";
import axios from "axios";
// const token = await user.getIdToken();
// console.log(token);

import { addUser, getUser, updateUser, deleteUser } from "../config/idb";

const GUEST_USER_ID = 808;

export default function Home({
  user,
  auth,
  setMessage,
  setGameLoading,
  setErrorMessage,
}) {
  let [DailyPuzzle, setDailyPuzzle] = useState(null);

  useEffect(() => {
    async function init() {
      setGameLoading(true);
      try {
        const date = new Date();
        const formattedDate = new Date(date).toLocaleDateString("en-CA", {
          timeZone: "Asia/Kolkata",
        });
        const userDB = await getUser(GUEST_USER_ID);

        if (!userDB) {
          await addUser({
            id: GUEST_USER_ID,
            name: "GUEST",
            attempted: false,
            isStreakAdded: false,
            date: formattedDate,
            daily_puzzle_data: {
              puzzle_info: [],
            },
          });
        } else {
          if (userDB.date !== formattedDate) {
            userDB.date = formattedDate;
            userDB.isStreakAdded = false;
            userDB.attempted = false;
            userDB.daily_puzzle_data = {
              puzzle_info: [],
            };

            await updateUser(userDB);
            console.log("user updated");
          }
        }
        //fetch daily puzzle data from backend
        await fetchData();

        if (user) {
          await updateStreakCount();
          await sendSyncData();
        }
      } catch (err) {
        console.log("Init error:", err);
      } finally {
        setGameLoading(false);
      }
    }

    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://project-u1ch6.vercel.app/api/daily-challenges/generate`,
        );

        if (res.data.status === "success") {
          setDailyPuzzle(res.data.dailyPuzzleData);
          // console.log(res.data.dailyPuzzleData);
        }
      } catch (err) {
        setErrorMessage("Failed to load daily puzzle. Please try again later.");
      }
    };
    init();
  }, [user]);

  async function updateStreakCount() {
    try {
      const userAuth = auth.currentUser;
      const userIDB = await getUser(GUEST_USER_ID);
      const token = await userAuth.getIdToken();
      if (!userIDB.isStreakAdded) {
        console.log("updating streak wait");
        const res = await axios.patch(
          "https://project-u1ch6.vercel.app/api/daily-activity-changes",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (res.data.status === "success") {
          userIDB.isStreakAdded = true;
          await updateUser(userIDB);
          setMessage(res.data.message);
        }

        if (res.data.status === "failure") {
          userIDB.isStreakAdded = true;
          await updateUser(userIDB);
          // console.log(res.data.message);
        }
      } else {
        console.log("streak already updated today");
      }
    } catch (err) {
      console.log("Failed to update streak.");
      // console.log("streak update error", err);
    }
  }

  async function sendSyncData() {
    const userIDB = await getUser(GUEST_USER_ID);
    if (
      userIDB.daily_puzzle_data.puzzle_info.length !== 0 &&
      userIDB.attempted
    ) {
      await updateDailyScore();
      console.log("data forwarded");
    } else {
      console.log("NO data to sent");
    }
  }

  async function updateDailyScore() {
    const userDB = await getUser(GUEST_USER_ID);
    let timeUsed = 0;
    let cleared = 0;
    let difficulty = { easy: 0, medium: 0, hard: 0 };

    for (const user of userDB.daily_puzzle_data.puzzle_info) {
      const timeMs =
        user.time.hour * 3600000 +
        user.time.min * 60000 +
        user.time.sec * 1000 +
        user.time.mili;

      timeUsed += timeMs;

      if (user.status) {
        cleared++;
      }
      difficulty[user.level] = difficulty[user.level] + 1;
    }
    let isFullyCompleted =
      userDB.daily_puzzle_data.puzzle_info[
        userDB.daily_puzzle_data.puzzle_info.length - 1
      ].status;

    const maxLevel = Object.keys(difficulty).reduce((a, b) =>
      difficulty[a] > difficulty[b] ? a : b,
    );
    const score = generateScore(maxLevel, cleared, timeUsed);

    //i have to pass- score , timeUsed , puzzle_id
    if (user) {
      const token = await user.getIdToken();
      const payload = {
        score: score,
        timeUsed: timeUsed,
        puzzle_id: DailyPuzzle.daily_puzzle_id,
        isFullyCompleted: isFullyCompleted,
      };
      try {
        const res = await axios.post(
          "https://project-u1ch6.vercel.app/api/daily-score",
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (res.data.status === "success") {
          userDB.daily_puzzle_data = {
            puzzle_info: [],
          };
          await updateUser(userDB);
        }

        if (res.data.status === "failure") {
          userDB.daily_puzzle_data = {
            puzzle_info: [],
          };
          await updateUser(userDB);
          console.log(res.data.message);
        }
      } catch (err) {
        setErrorMessage("Something went wrong while submitting your score!");
        // console.log("Something went wrong", err);
      }
    } else {
      // console.log("Guest Mode ");
      setScreen("loginRecommend");
    }
  }

  function generateScore(level, cleared, timeUsed) {
    const MAX_TIME = 86400000; // 1 day in milliseconds (24 * 60 * 60 * 1000)
    const difficulty = { easy: 1, medium: 2, hard: 3 };
    const timeFactor = 1 - timeUsed / MAX_TIME; // faster = higher score
    const base = difficulty[level] * cleared * 1000;
    return Math.round(base * (0.5 + timeFactor));
  }

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-slate-900 via-gray-950 to-black text-white overflow-hidden">
      {/* Soft Glow Background Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>

      {/* Navbar */}

      {/* Content Wrapper */}
      <div className="relative z-10 pt-22 px-6">
        <div className="mx-auto">
          {/* Game */}
          <GameUI
            setMessage={setMessage}
            user={user}
            DailyPuzzle={DailyPuzzle}
            setErrorMessage={setErrorMessage}
          />
        </div>
      </div>
    </div>
  );
}
