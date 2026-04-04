import { useState, useEffect } from "react";
import { useStopwatch } from "react-timer-hook";
import NumberMatrix from "../components/game/NumberMatrix";
import ObjectPatternMatch from "../components/game/ObjectPatternMatch";
import MemoryFlash from "../components/game/MemoryFlash";
import FlipCard from "../components/game/FlipCard";
import GuessNumber from "../components/game/GuessNumber";
import SinglePuzzleResult from "./modals/SinglePuzzleResult";

export default function SingleGame({ puzzle, handleLevelChange, setScreen }) {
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

  let [showModal, setShowModal] = useState(false);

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
    // Logic to load the next puzzle or level can be implemented here.
    handleLevelChange(puzzle.name, level);
    setShowModal(false);
  };

  const onClose = () => {
    setScreen("games");
  };

  return (
    <div>
      {showModal && (
        <SinglePuzzleResult
          time={totalSeconds * 1000 + milliseconds}
          onNext={onNext}
          onClose={onClose}
        />
      )}

      {puzzle.name && (
        <div className="flex h-[calc(100vh)] bg-slate-950 text-white">
          {/* LEFT SIDE – Puzzle Area */}
          <div className="w-[calc(100vw-25vw)] border-r border-purple-500/20 overflow-auto no-scrollbar">
            <div className="bg-slate-900/80 backdrop-blur-sm rounded-none shadow-xl p-6 h-full">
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

          {/* RIGHT SIDE – Control Panel */}
          <div className="w-[calc(100vw-75vw)] flex flex-col bg-slate-950">
            {/* Upper Half – Timer + Controls */}
            <div
              className="h-1/2 border-b border-purple-500/20 p-6 flex flex-col justify-center items-center
              bg-slate-900/60 backdrop-blur-sm"
            >
              {/* Timer */}
              <div className="text-center mb-6">
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-3 font-semibold">
                  ⏱ Elapsed Time
                </p>
                <div
                  className="bg-slate-800/80 border border-cyan-500/20 rounded-2xl px-6 py-4
                  shadow-[0_0_20px_rgba(0,255,255,0.08)]"
                >
                  <p className="text-3xl font-mono font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    {hours > 0 ? `${hours}h ` : ""}
                    {minutes > 0 ? `${minutes}m ` : ""}
                    {seconds}s {milliseconds}ms
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 w-full max-w-sm">
                <button
                  onClick={onGiveUp}
                  className="flex-1 bg-gradient-to-r from-red-600 to-rose-600
                    hover:from-red-500 hover:to-rose-500
                    py-3 rounded-xl font-bold text-sm
                    hover:scale-105 hover:shadow-[0_0_20px_rgba(239,68,68,0.5)]
                    transition-all duration-300 border border-red-500/30"
                >
                  🏳️ Give Up
                </button>
              </div>
            </div>

            {/* Lower Half – Rules Section */}
            <div className="h-1/2 p-5 overflow-auto bg-slate-950">
              <div
                className="bg-slate-900/70 backdrop-blur-sm border border-purple-500/20
                rounded-2xl p-5 shadow-[0_0_20px_rgba(139,92,246,0.1)] h-full"
              >
                <h2 className="text-base font-bold mb-4 text-purple-400 flex items-center gap-2">
                  <span className="text-lg">📖</span> How to Solve
                </h2>

                <div className="text-slate-300 space-y-2 text-sm leading-relaxed">
                  {puzzle.name === "number-matrix" && (
                    <>
                      🧩 <b className="text-cyan-400">Number Matrix</b>
                      <br />
                      <br />
                      1. Fill the grid so that each number appears only once in
                      every row and column.
                      <br />
                      <br />
                      2. Avoid duplicates and complete all cells correctly.
                    </>
                  )}

                  {puzzle.name === "object-pattern-match" && (
                    <>
                      🎯 <b className="text-cyan-400">Pattern Match</b>
                      <br />
                      <br />
                      1. Observe the given pattern carefully.
                      <br />
                      2. Select the correct option that logically completes or
                      matches the pattern.
                    </>
                  )}

                  {puzzle.name === "memory-flash" && (
                    <>
                      🧠 <b className="text-cyan-400">Memory Flash</b>
                      <br />
                      <br />
                      1. Memorize the grid shown for a few seconds.
                      <br />
                      2. After it disappears, recreate the exact pattern from
                      memory.
                    </>
                  )}

                  {puzzle.name === "flip-cards" && (
                    <>
                      🃏 <b className="text-cyan-400">Flip Card</b>
                      <br />
                      <br />
                      1. Flip cards to find matching pairs.
                      <br />
                      <br />
                      2. Match all pairs using memory with the least mistakes.
                    </>
                  )}

                  {puzzle.name === "guess-single-number" && (
                    <>
                      🔍 <b className="text-cyan-400">Find the Unique Number</b>
                      <br />
                      <br />
                      1. All numbers appear twice except one.
                      <br />
                      <br />
                      2. Identify and select the number that appears only once.
                      <br />
                      <span className="text-yellow-400">
                        ⚠ Only one attempt is allowed.
                      </span>
                    </>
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
