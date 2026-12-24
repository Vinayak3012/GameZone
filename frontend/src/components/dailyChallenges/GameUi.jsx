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
import {
  BookOpen,
  Brain,
  Clock3,
  Flag,
  Grid3X3,
  Layers,
  Search,
  Target,
  X,
} from "lucide-react";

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

  /* ── game logic (unchanged) ── */
  async function onStartPuzzle() {
    let res = await getUser(GUEST_USER_ID);
    if (res && res.attempted === true)
      return setErrorMessage("Your daily attempt is over!");
    setScreen(TodayPuzzle[puzzleNo].name);
  }

  async function checkScore() {
    pause();
    let res = await getUser(GUEST_USER_ID);
    res.attempted = true;
    res.daily_puzzle_data.daily_puzzle_id = DailyPuzzle.daily_puzzle_id;
    res.daily_puzzle_data.puzzle_info.push({
      id: TodayPuzzle[puzzleNo].puzzle_id,
      name: TodayPuzzle[puzzleNo].name,
      level: TodayPuzzle[puzzleNo].level,
      time: { hour: hours, min: minutes, sec: seconds, mili: milliseconds },
      status: true,
    });
    await updateUser(res);
    const userPuzzleData = await getUser(GUEST_USER_ID);
    setScoreData(userPuzzleData);
    if (puzzleNo + 1 === TodayPuzzle.length) {
      setScreen("challengeComplete");
      await updateDailyScore();
      return;
    }
    setScreen("modalSuccess");
    setPuzzleNo((n) => n + 1);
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
    res.daily_puzzle_data.puzzle_info.push({
      id: TodayPuzzle[puzzleNo].puzzle_id,
      name: TodayPuzzle[puzzleNo].name,
      level: TodayPuzzle[puzzleNo].level,
      time: { hour: hours, min: minutes, sec: seconds, mili: milliseconds },
      status: false,
    });
    await updateUser(res);
    const userPuzzleData = await getUser(GUEST_USER_ID);
    setScoreData(userPuzzleData);
    setScreen("challengeComplete");
    await updateDailyScore();
  }

  function onClose() {
    setScreen("rules");
  }

  async function updateDailyScore() {
    const userDB = await getUser(GUEST_USER_ID);
    let timeUsed = 0,
      cleared = 0;
    let difficulty = { easy: 0, medium: 0, hard: 0 };
    for (const u of userDB.daily_puzzle_data.puzzle_info) {
      const ms =
        u.time.hour * 3600000 +
        u.time.min * 60000 +
        u.time.sec * 1000 +
        u.time.mili;
      timeUsed += ms;
      if (u.status) cleared++;
      difficulty[u.level]++;
    }
    const maxLevel = Object.keys(difficulty).reduce((a, b) =>
      difficulty[a] > difficulty[b] ? a : b,
    );
    const isFullyCompleted =
      userDB.daily_puzzle_data.puzzle_info[
        userDB.daily_puzzle_data.puzzle_info.length - 1
      ].status;
    const score = generateScore(maxLevel, cleared, timeUsed);
    if (user) {
      const token = await user.getIdToken();
      try {
        const res = await axios.post(
          "https://project-u1ch6.vercel.app/api/daily-score",
          {
            score,
            timeUsed,
            puzzle_id: DailyPuzzle.daily_puzzle_id,
            isFullyCompleted,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );
        userDB.daily_puzzle_data = { puzzle_info: [] };
        await updateUser(userDB);
      } catch {
        setErrorMessage("Something went wrong while submitting your score!");
      }
    } else {
      setScreen("loginRecommend");
    }
  }

  function generateScore(level, cleared, timeUsed) {
    const difficulty = { easy: 1, medium: 2, hard: 3 };
    const timeFactor = 1 - timeUsed / 86400000;
    return Math.round(difficulty[level] * cleared * 1000 * (0.5 + timeFactor));
  }

  /* ── derived state ── */
  const inPuzzle = [
    "puzzle1",
    "puzzle2",
    "puzzle3",
    "puzzle4",
    "puzzle5",
  ].includes(screen);

  const rulesMap = {
    puzzle1: {
      icon: Grid3X3,
      title: "Number Matrix",
      steps: [
        "Fill the grid — each number once per row & column.",
        "Tap any editable cell to cycle its value.",
        "All cells must be filled correctly.",
      ],
    },
    puzzle2: {
      icon: Target,
      title: "Pattern Match",
      steps: [
        "Study the pattern carefully.",
        "Tap ↻ on editable cells to cycle options.",
        "Complete the sequence logically.",
      ],
    },
    puzzle3: {
      icon: Brain,
      title: "Memory Flash",
      steps: [
        "Memorize the color grid shown briefly.",
        "After it hides, tap cells to recreate it.",
        "Match every color exactly.",
      ],
    },
    puzzle4: {
      icon: Layers,
      title: "Flip Cards",
      steps: [
        "Watch the card positions during preview.",
        "Tap cards to flip and find matching pairs.",
        "Match all pairs to win.",
      ],
    },
    puzzle5: {
      icon: Search,
      title: "Unique Number",
      steps: [
        "Every number appears twice — except one.",
        "Type the number that appears only once.",
        "⚠ Only one attempt allowed.",
      ],
    },
  };
  const rule = rulesMap[screen];

  /* ── timer display ── */
  const timerStr = `${hours > 0 ? `${hours}h ` : ""}${minutes > 0 ? `${minutes}m ` : ""}${seconds}s ${milliseconds}ms`;

  return (
    <div>
      {/* ── Modals ── */}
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

      {/* ── Rules screen ── */}
      {screen === "rules" && <Rules onStartPuzzle={onStartPuzzle} />}

      {/* ── Active puzzle screen ── */}
      {inPuzzle && (
        /**
         * KEY FIX: h-[100dvh] accounts for mobile browser chrome (address bar).
         * flex-col on mobile  → puzzle area on top, control bar pinned at bottom.
         * flex-row on desktop → puzzle left, sidebar right.
         * overflow-hidden on root prevents any child from breaking the viewport.
         */
        <div
          className="daily-active flex flex-col md:flex-row bg-slate-950 text-white overflow-hidden"
          style={{ height: "calc(100dvh - var(--nav-height))" }}
        >
          {/* ══════════════════════════════════════════
              PUZZLE AREA
              flex-1 + min-h-0  → shrinks properly in flex-col
              overflow-auto     → large grids scroll inside this box
          ══════════════════════════════════════════ */}
          <div
            className="flex-1 min-h-0 overflow-auto no-scrollbar
                          border-b md:border-b-0 md:border-r border-purple-500/20"
          >
            <div className="game-panel h-full p-2 sm:p-4 md:p-5">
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

          {/* ══════════════════════════════════════════
              CONTROL PANEL
              shrink-0  → never gets squeezed or pushed off-screen
              Mobile    → compact horizontal bar at the bottom
              Desktop   → full-height sidebar on the right
          ══════════════════════════════════════════ */}
          <div className="shrink-0 md:w-64 lg:w-72 flex flex-col bg-slate-950">
            {/* ── Timer + action row (always visible) ── */}
            <div
              className="flex flex-row md:flex-col
                            items-center justify-between md:justify-center
                            gap-2 md:gap-5
                            px-3 py-2 md:py-7
                            border-t md:border-t-0 md:border-b border-purple-500/20
                            bg-slate-900/70 backdrop-blur-sm"
            >
              {/* Progress badge */}
              <span
                className="px-2.5 py-1 rounded-full shrink-0
                               bg-purple-500/20 border border-purple-500/30
                               text-purple-300 text-[10px] font-bold whitespace-nowrap"
              >
                {puzzleNo + 1}&nbsp;/&nbsp;{TodayPuzzle?.length || 5}
              </span>

              {/* Timer */}
              <div
                className="game-panel bg-slate-800/90 border border-cyan-500/25 rounded-xl
                              px-3 py-1.5 md:px-5 md:py-3
                              shadow-[0_0_12px_rgba(0,255,255,0.07)]
                              text-center shrink-0"
              >
                <p className="hidden md:flex items-center justify-center gap-1 text-[10px] text-slate-500 uppercase tracking-widest mb-1">
                  <Clock3 size={12} aria-hidden="true" /> Elapsed
                </p>
                <p
                  className="text-xs md:text-xl font-mono font-bold whitespace-nowrap
                              bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
                >
                  {timerStr}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-2 md:flex-col md:w-full shrink-0">
                <button
                  onClick={onGiveUp}
                  className="px-3 py-1.5 md:w-full md:py-3 rounded-xl font-bold text-xs md:text-sm
                             bg-gradient-to-r from-red-600 to-rose-600
                             hover:from-red-500 hover:to-rose-500
                             hover:shadow-[0_0_14px_rgba(239,68,68,0.5)]
                             border border-red-500/30 transition-all duration-300 whitespace-nowrap"
                >
                  <Flag size={14} className="inline mr-1" aria-hidden="true" /> Give up
                </button>

                {/* Rules toggle — mobile only */}
                <button
                  onClick={() => setShowRules((v) => !v)}
                  className="px-3 py-1.5 rounded-xl font-bold text-xs
                             bg-slate-800 border border-purple-500/30
                             hover:border-purple-400/60 transition-all duration-300
                             md:hidden whitespace-nowrap"
                >
                  {showRules ? <><X size={14} className="inline mr-1" /> Hide</> : <><BookOpen size={14} className="inline mr-1" /> Rules</>}
                </button>
              </div>
            </div>

            {/* ── Mobile collapsible rules ── */}
            {showRules && (
              <div
                className="md:hidden px-4 py-3 bg-slate-900/80 border-t border-purple-500/15
                              max-h-44 overflow-auto no-scrollbar"
              >
                {rule && (
                  <>
                    <p className="font-bold text-purple-400 text-sm mb-2 flex items-center gap-2">
                      <rule.icon size={15} aria-hidden="true" />
                      {rule.title}
                    </p>
                    <ol className="space-y-1.5">
                      {rule.steps.map((s, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-xs text-slate-400 leading-relaxed"
                        >
                          <span className="text-purple-500 font-bold shrink-0">
                            {i + 1}.
                          </span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>
                  </>
                )}
              </div>
            )}

            {/* ── Desktop rules panel ── */}
            <div className="hidden md:flex flex-1 min-h-0 overflow-auto no-scrollbar p-4 bg-slate-950">
              <div
                className="bg-slate-900/70 border border-purple-500/20
                              rounded-2xl p-5 shadow-[0_0_15px_rgba(139,92,246,0.08)] w-full"
              >
                <h2 className="text-sm font-bold mb-4 text-purple-400 flex items-center gap-2">
                  <BookOpen size={15} aria-hidden="true" /> How to solve
                </h2>
                {rule && (
                  <div className="space-y-3 text-sm">
                    <p className="font-bold text-cyan-400 flex items-center gap-2">
                      <rule.icon size={15} aria-hidden="true" />
                      {rule.title}
                    </p>
                    <ol className="space-y-2">
                      {rule.steps.map((s, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-purple-500 font-bold shrink-0">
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
          {/* end control panel */}
        </div>
      )}
    </div>
  );
}
