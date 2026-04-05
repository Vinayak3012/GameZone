import { useState, useEffect } from "react";
import { useStopwatch } from "react-timer-hook";
import { getUser, updateUser } from "../../config/idb";
import PuzzleResultModal from "../modals/PuzzleResultModal";
import NumberMatrix from "../game/NumberMatrix";
import ObjectPatternMatch from "../game/ObjectPatternMatch";
import Rules from "./Rules";
import ChallengeCompleteModal from "../modals/ChallengeCompleteModal";
import LeaderBoardPromptModal from "../modals/LeaderboardPromptModal";
import axios from "axios";
import MemoryFlash from "../game/MemoryFlash";
import FlipCard from "../game/FlipCard";
import GuessNumber from "../game/GuessNumber";

const GUEST_USER_ID = 808;

export default function GameUI({
  setMessage,
  user,
  DailyPuzzle,
  setErrorMessage,
}) {
  const {
    totalSeconds,
    milliseconds,
    seconds,
    minutes,
    hours,
    isRunning,
    start,
    pause,
    reset,
  } = useStopwatch({ autoStart: false, interval: 20 });

  let [scoreData, setScoreData] = useState(null);
  let [puzzleNo, setPuzzleNo] = useState(0);
  let [screen, setScreen] = useState("rules");
  const [showRules, setShowRules] = useState(false);

  const TodayPuzzle = DailyPuzzle?.puzzles;

  async function onStartPuzzle() {
    let res = await getUser(GUEST_USER_ID);
    if (res && res.attempted === true) {
      return setErrorMessage("Your daily attempt is over!");
    }
    setScreen(TodayPuzzle[puzzleNo].name);
  }

  async function checkScore() {
    pause();
    let res = await getUser(GUEST_USER_ID);
    res.attempted = true;
    res.daily_puzzle_data.daily_puzzle_id = DailyPuzzle.daily_puzzle_id;
    let puzzle_info = {
      id: TodayPuzzle[puzzleNo].puzzle_id,
      name: TodayPuzzle[puzzleNo].name,
      level: TodayPuzzle[puzzleNo].level,
      time: { hour: hours, min: minutes, sec: seconds, mili: milliseconds },
      status: true,
    };
    res.daily_puzzle_data.puzzle_info.push(puzzle_info);
    await updateUser(res);
    let userPuzzleData = await getUser(GUEST_USER_ID);
    setScoreData(userPuzzleData);
    if (puzzleNo + 1 === TodayPuzzle.length) {
      setScreen("challengeComplete");
      await updateDailyScore();
      return;
    }
    setScreen("modalSuccess");
    setPuzzleNo((puzzleNo) => puzzleNo + 1);
  }

  function onNext() {
    reset(new Date(), false);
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
      time: { hour: hours, min: minutes, sec: seconds, mili: milliseconds },
      status: false,
    };
    res.daily_puzzle_data.puzzle_info.push(puzzle_info);
    await updateUser(res);
    let userPuzzleData = await getUser(GUEST_USER_ID);
    setScoreData(userPuzzleData);
    setScreen("challengeComplete");
    await updateDailyScore();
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
      if (user.status) cleared++;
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
    if (user) {
      const token = await user.getIdToken();
      const payload = {
        score,
        timeUsed,
        puzzle_id: DailyPuzzle.daily_puzzle_id,
        isFullyCompleted,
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
        if (res.data.status === "success" || res.data.status === "failure") {
          userDB.daily_puzzle_data = { puzzle_info: [] };
          await updateUser(userDB);
        }
      } catch (err) {
        setErrorMessage("Something went wrong while submitting your score!");
      }
    } else {
      setScreen("loginRecommend");
    }
  }

  function generateScore(level, cleared, timeUsed) {
    const MAX_TIME = 86400000;
    const difficulty = { easy: 1, medium: 2, hard: 3 };
    const timeFactor = 1 - timeUsed / MAX_TIME;
    const base = difficulty[level] * cleared * 1000;
    return Math.round(base * (0.5 + timeFactor));
  }

  const inPuzzle = [
    "puzzle1",
    "puzzle2",
    "puzzle3",
    "puzzle4",
    "puzzle5",
  ].includes(screen);

  const rulesMap = {
    puzzle1: {
      icon: "🧩",
      title: "Number Matrix",
      steps: [
        "Fill the grid so each number appears only once per row and column.",
        "Tap editable cells to cycle values.",
        "Avoid duplicates in all cells.",
      ],
    },
    puzzle2: {
      icon: "🎯",
      title: "Pattern Match",
      steps: [
        "Observe the pattern carefully.",
        "Tap Switch on editable cells to cycle options.",
        "Complete the pattern logically.",
      ],
    },
    puzzle3: {
      icon: "🧠",
      title: "Memory Flash",
      steps: [
        "Memorize the color grid shown for a few seconds.",
        "Recreate the exact pattern from memory.",
        "Tap cells to cycle through colors.",
      ],
    },
    puzzle4: {
      icon: "🃏",
      title: "Flip Cards",
      steps: [
        "Memorize card positions shown briefly.",
        "Flip cards to find matching pairs.",
        "Match all pairs with the least mistakes.",
      ],
    },
    puzzle5: {
      icon: "🔍",
      title: "Unique Number",
      steps: [
        "All numbers appear twice except one.",
        "Identify the number that appears only once.",
        "⚠ Only one attempt allowed.",
      ],
    },
  };
  const rule = rulesMap[screen];

  return (
    <div>
      {screen === "modalSuccess" && (
        <PuzzleResultModal
          type="success"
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

      {inPuzzle && (
        <div className="flex flex-col md:flex-row h-screen bg-slate-950 text-white overflow-hidden">
          {/* ── PUZZLE AREA ── */}
          <div className="flex-1 overflow-auto no-scrollbar border-b md:border-b-0 md:border-r border-purple-500/20">
            <div className="bg-slate-900/80 h-full p-3 sm:p-5">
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
              {screen === "puzzle3" && (
                <MemoryFlash
                  options={{ start, pause, checkScore }}
                  puzzle={TodayPuzzle[puzzleNo]}
                />
              )}
              {screen === "puzzle4" && (
                <FlipCard
                  options={{ start, pause, checkScore }}
                  puzzle={TodayPuzzle[puzzleNo]}
                />
              )}
              {screen === "puzzle5" && (
                <GuessNumber
                  options={{ start, pause, checkScore, onGiveUp }}
                  puzzle={TodayPuzzle[puzzleNo]}
                />
              )}
            </div>
          </div>

          {/* ── CONTROL PANEL ── */}
          <div className="md:w-64 lg:w-72 flex flex-col bg-slate-950">
            {/* Timer + Controls */}
            <div
              className="
              flex flex-row md:flex-col
              items-center justify-between md:justify-center
              gap-3 md:gap-5
              px-4 py-3 md:py-7
              border-b border-purple-500/20
              bg-slate-900/60 backdrop-blur-sm
            "
            >
              {/* Progress badge — desktop only */}
              <div className="hidden md:flex justify-center mb-1">
                <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                  Puzzle {puzzleNo + 1} of {TodayPuzzle?.length || 5}
                </span>
              </div>

              {/* Timer */}
              <div className="text-center">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 hidden md:block">
                  ⏱ Elapsed Time
                </p>
                <div
                  className="bg-slate-800/80 border border-cyan-500/20 rounded-xl px-3 py-2 md:px-5 md:py-3
                  shadow-[0_0_15px_rgba(0,255,255,0.07)]"
                >
                  <p className="text-sm md:text-2xl font-mono font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent whitespace-nowrap">
                    {hours > 0 ? `${hours}h ` : ""}
                    {minutes > 0 ? `${minutes}m ` : ""}
                    {seconds}s {milliseconds}ms
                  </p>
                </div>
              </div>

              {/* Progress badge — mobile inline */}
              <span className="md:hidden px-2 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[10px] font-semibold whitespace-nowrap">
                {puzzleNo + 1}/{TodayPuzzle?.length || 5}
              </span>

              {/* Action buttons */}
              <div className="flex gap-2 md:w-full md:flex-col">
                <button
                  onClick={onGiveUp}
                  className="px-4 py-2 md:w-full md:py-3 rounded-xl font-bold text-xs md:text-sm
                    bg-gradient-to-r from-red-600 to-rose-600
                    hover:from-red-500 hover:to-rose-500
                    hover:scale-105 hover:shadow-[0_0_16px_rgba(239,68,68,0.5)]
                    border border-red-500/30 transition-all duration-300 whitespace-nowrap"
                >
                  🏳️ Give Up
                </button>
                <button
                  onClick={() => setShowRules(!showRules)}
                  className="px-4 py-2 rounded-xl font-bold text-xs
                    bg-slate-800 border border-purple-500/30
                    hover:border-purple-400/60 transition-all duration-300
                    md:hidden whitespace-nowrap"
                >
                  {showRules ? "✕ Close" : "📖 Rules"}
                </button>
              </div>
            </div>

            {/* Mobile collapsible rules */}
            {showRules && (
              <div className="md:hidden px-4 py-3 bg-slate-900/80 border-b border-purple-500/20">
                {rule && (
                  <div>
                    <p className="font-bold text-purple-400 text-sm mb-2">
                      {rule.icon} {rule.title}
                    </p>
                    <ol className="space-y-1">
                      {rule.steps.map((s, i) => (
                        <li
                          key={i}
                          className="text-slate-400 text-xs leading-relaxed"
                        >
                          {i + 1}. {s}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            )}

            {/* Desktop rules panel */}
            <div className="hidden md:flex flex-1 p-4 overflow-auto bg-slate-950">
              <div
                className="bg-slate-900/70 border border-purple-500/20
                rounded-2xl p-5 shadow-[0_0_15px_rgba(139,92,246,0.08)] w-full"
              >
                <h2 className="text-sm font-bold mb-4 text-purple-400 flex items-center gap-2">
                  📖 How to Solve
                </h2>
                {rule && (
                  <div className="text-slate-300 text-sm leading-relaxed space-y-3">
                    <p className="font-bold text-cyan-400">
                      {rule.icon} {rule.title}
                    </p>
                    <ol className="space-y-2">
                      {rule.steps.map((s, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-purple-500 font-bold flex-shrink-0">
                            {i + 1}.
                          </span>
                          <span className="text-slate-400">{s}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
