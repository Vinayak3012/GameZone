import { useState } from "react";
import { useStopwatch } from "react-timer-hook";
import NumberMatrix from "../components/game/NumberMatrix";
import ObjectPatternMatch from "../components/game/ObjectPatternMatch";
import MemoryFlash from "../components/game/MemoryFlash";
import FlipCard from "../components/game/FlipCard";
import GuessNumber from "../components/game/GuessNumber";
import SinglePuzzleResult from "./modals/SinglePuzzleResult";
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

export default function SingleGame({ puzzle, handleLevelChange, setScreen }) {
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

  const [showModal, setShowModal] = useState(false);
  const [showRules, setShowRules] = useState(false);

  const onGiveUp = () => {
    pause();
    setScreen("games");
  };

  const checkScore = () => {
    pause();
    setShowModal(true);
  };

  const onNext = (level) => {
    reset(new Date(), false);
    handleLevelChange(puzzle.name, level);
    setShowModal(false);
  };

  const onClose = () => {
    setScreen("games");
  };

  const rulesContent = {
    "number-matrix": {
      icon: Grid3X3,
      title: "Number Matrix",
      steps: [
        "Fill the grid so each number appears only once in every row and column.",
        "Click/tap an editable cell to cycle its value.",
        "Avoid duplicates and complete all cells correctly.",
      ],
    },
    "object-pattern-match": {
      icon: Target,
      title: "Pattern Match",
      steps: [
        "Observe the given pattern carefully.",
        "Tap the Switch button on editable cells to cycle through options.",
        "Select the option that logically completes the pattern.",
      ],
    },
    "memory-flash": {
      icon: Brain,
      title: "Memory Flash",
      steps: [
        "Memorize the color grid shown for a few seconds.",
        "After it disappears, recreate the exact pattern from memory.",
        "Tap cells to cycle through colors.",
      ],
    },
    "flip-cards": {
      icon: Layers,
      title: "Flip Cards",
      steps: [
        "Memorize the card positions shown briefly.",
        "Flip cards to reveal their values.",
        "Match all pairs using memory with the least mistakes.",
      ],
    },
    "guess-single-number": {
      icon: Search,
      title: "Find the Unique Number",
      steps: [
        "All numbers appear twice except one.",
        "Identify and select the number that appears only once.",
        "⚠ Only one attempt is allowed.",
      ],
    },
  };

  const rule = rulesContent[puzzle.name];

  return (
    <div className="single-game">
      {showModal && (
        <SinglePuzzleResult
          time={totalSeconds * 1000 + milliseconds}
          onNext={onNext}
          onClose={onClose}
        />
      )}

      {puzzle.name && (
        <div className="single-game-active flex flex-col md:flex-row bg-slate-950 text-white overflow-hidden">
          {/* ── PUZZLE AREA ─────────────────────────────── */}
          <div className="flex-1 overflow-auto no-scrollbar border-b md:border-b-0 md:border-r border-purple-500/20">
            <div className="game-panel h-full p-3 sm:p-5">
              {puzzle.name === "number-matrix" && (
                <NumberMatrix
                  options={{ start, pause, checkScore }}
                  puzzle={puzzle.puzzle}
                />
              )}
              {puzzle.name === "object-pattern-match" && (
                <ObjectPatternMatch
                  options={{ start, pause, checkScore }}
                  puzzle={puzzle.puzzle}
                />
              )}
              {puzzle.name === "memory-flash" && (
                <MemoryFlash
                  options={{ start, pause, checkScore }}
                  puzzle={puzzle.puzzle}
                />
              )}
              {puzzle.name === "flip-cards" && (
                <FlipCard
                  options={{ start, pause, checkScore }}
                  puzzle={puzzle.puzzle}
                />
              )}
              {puzzle.name === "guess-single-number" && (
                <GuessNumber
                  options={{ start, pause, checkScore }}
                  puzzle={puzzle.puzzle}
                />
              )}
            </div>
          </div>

          {/* ── CONTROL PANEL (desktop sidebar / mobile bottom bar) ── */}
          <div
            className="
            md:w-64 lg:w-72
            flex flex-col
            bg-slate-950
          "
          >
            {/* ── Timer + Controls ── */}
            <div
              className="
              flex flex-row md:flex-col
              items-center justify-between md:justify-center
              gap-3 md:gap-5
              px-4 py-3 md:py-8
              border-b border-purple-500/20 md:border-b
              bg-slate-900/60 backdrop-blur-sm
            "
            >
              {/* Timer */}
              <div className="text-center">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 hidden md:flex items-center justify-center gap-1">
                  <Clock3 size={12} aria-hidden="true" /> Elapsed time
                </p>
                <div
                  className="bg-slate-800/80 border border-cyan-500/20 rounded-xl px-3 py-2 md:px-5 md:py-3
                  shadow-[0_0_15px_rgba(0,255,255,0.07)]"
                >
                  <p className="text-base md:text-2xl font-mono font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent whitespace-nowrap">
                    {hours > 0 ? `${hours}h ` : ""}
                    {minutes > 0 ? `${minutes}m ` : ""}
                    {seconds}s {milliseconds}ms
                  </p>
                </div>
              </div>

              {/* Buttons row */}
              <div className="flex gap-2 md:w-full md:flex-col">
                <button
                  onClick={onGiveUp}
                  className="px-4 py-2 md:w-full md:py-3 rounded-xl font-bold text-xs md:text-sm
                    bg-gradient-to-r from-red-600 to-rose-600
                    hover:from-red-500 hover:to-rose-500
                    hover:scale-105 hover:shadow-[0_0_16px_rgba(239,68,68,0.5)]
                    border border-red-500/30 transition-all duration-300 whitespace-nowrap"
                >
                  <Flag size={14} className="inline mr-1" aria-hidden="true" /> Give up
                </button>

                {/* Rules toggle — mobile only */}
                <button
                  onClick={() => setShowRules(!showRules)}
                  className="px-4 py-2 rounded-xl font-bold text-xs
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
              <div className="md:hidden px-4 py-3 bg-slate-900/80 border-b border-purple-500/20">
                {rule && (
                  <div>
                    <p className="font-bold text-purple-400 text-sm mb-2 flex items-center gap-2">
                      <rule.icon size={15} aria-hidden="true" />
                      {rule.title}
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

            {/* ── Desktop rules panel ── */}
            <div className="hidden md:flex flex-1 p-4 overflow-auto bg-slate-950">
              <div
                className="bg-slate-900/70 border border-purple-500/20
                rounded-2xl p-5 shadow-[0_0_15px_rgba(139,92,246,0.08)] w-full"
              >
                <h2 className="text-sm font-bold mb-4 text-purple-400 flex items-center gap-2">
                  <BookOpen size={15} aria-hidden="true" /> How to solve
                </h2>
                {rule && (
                  <div className="text-slate-300 text-sm leading-relaxed space-y-2">
                    <p className="font-bold text-cyan-400 flex items-center gap-2">
                      <rule.icon size={15} aria-hidden="true" />
                      {rule.title}
                    </p>
                    <ol className="space-y-2 mt-2">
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
