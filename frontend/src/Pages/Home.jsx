import { auth, provider } from "../config/firebase";
import { useState, useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import SignIn from "../components/SignIn";
import Login from "../components/Login";
import { signOut } from "firebase/auth";
import Message from "../components/Message";
import Navbar from "../components/Navbar";
import GameUI from "../components/dailyChallenges/GameUi";
import axios from "axios";

// const token = await user.getIdToken();
// console.log(token);

import { addUser, getUser, updateUser, deleteUser } from "../config/idb";
import { DailyPuzzle } from "../utils/dailyFivePuzzleGenerator";

const GUEST_USER_ID = 808;

export default function Home() {
  let [screen, setScreen] = useState("Home");
  let [message, setMessage] = useState("");
  let [user, loading, error] = useAuthState(auth);

  useEffect(() => {
    if (loading) {
      return;
    }
    if (!user) {
      setScreen("Login");
      setMessage("Please Login To Forward");
    } else {
      sendSyncData();
      setScreen("Home");
    }

    async function generateData() {
      const date = new Date();
      const formattedDate = date.toISOString().split("T")[0];
      const userDB = await getUser(GUEST_USER_ID);

      if (!userDB) {
        await addUser({
          id: GUEST_USER_ID,
          name: "GUEST",
          attempted: false,
          date: formattedDate,
          daily_puzzle_data: {
            puzzle_info: [],
          },
        });
      } else {
        if (userDB.date !== formattedDate) {
          userDB.date = formattedDate;
          ((userDB.attempted = false),
            (userDB.daily_puzzle_data = {
              puzzle_info: [],
            }),
            await updateUser(userDB));
          console.log("i update user");
        }
      }
    }
    generateData();
  }, [auth, loading, user]);

  async function sendSyncData() {
    const userIDB = await getUser(GUEST_USER_ID);

    if (
      userIDB.daily_puzzle_data.puzzle_info.length !== 0 &&
      userIDB.attempted
    ) {
      updateDailyScore();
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
      };
      try {
        const res = await axios.post(
          "http://localhost:5555/api/dailyScore",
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
      } catch (err) {
        console.log("Something went wrong", err);
      }
    } else {
      console.log("Guest Mode ");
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

  // console.log(user);
  const handleLogout = async () => {
    await signOut(auth);
    setMessage("Logged out successfully");
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-slate-900 via-gray-950 to-black text-white overflow-hidden">
      {/* Soft Glow Background Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>

      {/* Navbar */}
      <Navbar options={{ user, setScreen, handleLogout }} />

      {/* Content Wrapper */}
      <div className="relative z-10 pt-22 px-6">
        {message && (
          <div className="fixed top-20 right-6 z-50">
            <Message message={message} setMessage={setMessage} />
          </div>
        )}

        {screen == "SignIn" && (
          <SignIn setScreen={setScreen} setMessage={setMessage} />
        )}

        {screen == "Login" && (
          <Login setScreen={setScreen} setMessage={setMessage} />
        )}

        {screen == "Home" && (
          <div className="mx-auto">
            {/* Game */}
            <GameUI setMessage={setMessage} user={user} />
          </div>
        )}
      </div>
    </div>
  );
}
