import { useState } from "react";
import { useStopwatch } from "react-timer-hook";
import { getUser, updateUser } from "../../config/idb";
import { DailyPuzzle } from "../../utils/dailyFivePuzzleGenerator";
import PuzzleResultModal from "../modals/PuzzleResultModal";
import NumberMatrix from "../game/NumberMatrix";
import ObjectPatternMatch from "../game/ObjectPatternMatch";
import Rules from "./Rules";
import ChallengeCompleteModal from "../modals/ChallengeCompleteModal";
import LeaderBoardPromptModal from "../modals/LeaderboardPromptModal";
import axios from "axios";

const GUEST_USER_ID = 808;

//after some time reset the time please fix it today

const TodayPuzzle = DailyPuzzle.puzzles;

export default function GameUI({ setMessage, user }) {
  const {
    totalSeconds,
    milliseconds,
    seconds,
    minutes,
    hours,
    days,
    isRunning,
    start,
    pause,
    reset,
  } = useStopwatch({ autoStart: false, interval: 20 });

  let [scoreData, setScoreData] = useState(null);
  let [puzzleNo, setPuzzleNo] = useState(0);
  let [screen, setScreen] = useState("rules");

  async function onStartPuzzle() {
    let res = await getUser(GUEST_USER_ID);
    if (res && res.attempted === true) {
      return setMessage("Your daily attempt is over!");
    }
    setScreen(TodayPuzzle[puzzleNo].name);
    start();
  }

  async function checkScore() {
    pause();
    let res = await getUser(GUEST_USER_ID);
    // console.log(res);

    res.attempted = true;
    res.daily_puzzle_data.daily_puzzle_id = DailyPuzzle.daily_puzzle_id;
    let puzzle_info = {
      id: TodayPuzzle[puzzleNo].puzzle_id,
      name: TodayPuzzle[puzzleNo].name,
      level: TodayPuzzle[puzzleNo].level,
      time: {
        hour: hours,
        min: minutes,
        sec: seconds,
        mili: milliseconds,
      },
      status: true,
    };

    res.daily_puzzle_data.puzzle_info.push(puzzle_info);
    await updateUser(res);

    let userPuzzleData = await getUser(GUEST_USER_ID);
    // console.log(userPuzzleData);
    setScoreData(userPuzzleData);

    if (puzzleNo + 1 === TodayPuzzle.length) {
      setScreen("challengeComplete");
      updateDailyScore();
      return;
    }
    setScreen("modalSuccess");
    setPuzzleNo((puzzleNo) => puzzleNo + 1);
  }

  function onNext() {
    reset();
    setScreen(TodayPuzzle[puzzleNo].name);
  }

  async function onGiveUp() {
    pause();
    let res = await getUser(GUEST_USER_ID);

    res.attempted = true;
    res.daily_puzzle_data.daily_puzzle_id = DailyPuzzle.daily_puzzle_id;
    let puzzle_info = {
      id: TodayPuzzle[puzzleNo].puzzle_id,
      name: TodayPuzzle[puzzleNo].name,
      level: TodayPuzzle[puzzleNo].level,
      time: {
        hour: hours,
        min: minutes,
        sec: seconds,
        mili: milliseconds,
      },
      status: false,
    };
    res.daily_puzzle_data.puzzle_info.push(puzzle_info);
    await updateUser(res);

    let userPuzzleData = await getUser(GUEST_USER_ID);
    setScoreData(userPuzzleData);
    setScreen("challengeComplete");
    updateDailyScore();
    return;
  }

  function onClose() {
    return setScreen("rules");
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

    let isFullyCompleted =
      userDB.daily_puzzle_data.puzzle_info[
        userDB.daily_puzzle_data.puzzle_info.length - 1
      ].status;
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
          "http://localhost:5555/api/daily-score",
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

  return (
    <div>
      {screen === "modalSuccess" && (
        <PuzzleResultModal
          type={"success"}
          seconds={seconds}
          milliseconds={milliseconds}
          scoreData={scoreData}
          puzzleNo={puzzleNo}
          onNext={onNext}
          onGiveUp={onGiveUp}
        />
      )}

      {screen === "challengeComplete" && (
        <ChallengeCompleteModal
          onClose={onClose}
          scoreData={scoreData}
          puzzleNo={puzzleNo}
        />
      )}

      {screen === "loginRecommend" && (
        <LeaderBoardPromptModal setScreen={setScreen} />
      )}

      {screen === "rules" && <Rules onStartPuzzle={onStartPuzzle} />}

      {["puzzle1", "puzzle2", "puzzle3", "puzzle4", "puzzle5"].includes(
        screen,
      ) && (
        <div className="flex h-[calc(100vh)] bg-gray-950 text-white">
          {/* LEFT SIDE – Puzzle Area */}
          <div className="w-[calc(100vw-25vw)] border-r border-gray-800 overflow-auto no-scrollbar ">
            <div className="bg-gray-900 rounded-2xl shadow-xl p-6 h-full">
              {screen === "puzzle1" && (
                <NumberMatrix
                  options={{ start, pause, checkScore }}
                  puzzle={TodayPuzzle[puzzleNo]}
                />
              )}
              {screen === "puzzle2" && (
                <ObjectPatternMatch
                  options={{ start, pause, checkScore }}
                  puzzle={TodayPuzzle[puzzleNo]}
                />
              )}
            </div>
          </div>

          {/* RIGHT SIDE – Control Panel */}
          <div className="w-[calc(100vw-75vw)] flex flex-col">
            {/* Upper Half – Timer + Controls */}
            <div className="h-1/2 border-b border-gray-800 p-6 flex flex-col justify-center items-center bg-gray-900">
              {/* Timer */}
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-2">Time</p>
                <p className="text-5xl font-mono">
                  {hours > 0 ? hours + "." : ""}
                  {minutes > 0 ? minutes + "." : ""}
                  {seconds}.{milliseconds}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-8 w-full max-w-sm">
                {/* <button
                onClick={onSubmit}
                className="flex-1 bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold transition"
              >
                Submit
              </button> */}

                <button
                  onClick={onGiveUp}
                  className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl font-semibold transition"
                >
                  Give Up
                </button>
              </div>
            </div>

            {/* Lower Half – Rules Section */}
            <div className="h-1/2 p-6 overflow-auto bg-gray-950">
              <div className="bg-gray-900 rounded-2xl p-6 shadow-lg h-full">
                <h2 className="text-xl font-semibold mb-4 text-indigo-400">
                  How to solve?
                </h2>

                <div className="text-gray-300 space-y-2 text-sm">
                  {screen === "puzzle1" && (
                    <>
                      {" "}
                      Solve the number grid without repeating values in rows and
                      columns.
                    </>
                  )}

                  {screen === "puzzle2" && (
                    <>
                      {" "}
                      Identify the correct visual or logical pattern from given
                      options.
                    </>
                  )}

                  {screen === "puzzle3" && (
                    <>
                      {" "}
                      Find the next value in a mathematical or logical sequence.
                    </>
                  )}

                  {screen === "puzzle4" && (
                    <> Use logical clues to correctly fill the grid.</>
                  )}

                  {screen === "puzzle5" && (
                    <> Solve logic gate or truth-table based puzzles.</>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
