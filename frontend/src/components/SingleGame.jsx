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
        <div className="flex h-[calc(100vh)] bg-gray-950 text-white">
          {/* LEFT SIDE – Puzzle Area */}
          <div className="w-[calc(100vw-25vw)] border-r border-gray-800 overflow-auto no-scrollbar ">
            <div className="bg-gray-900 rounded-2xl shadow-xl p-6 h-full">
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
          <div className="w-[calc(100vw-75vw)] flex flex-col">
            {/* Upper Half – Timer + Controls */}
            <div className="h-1/2 border-b border-gray-800 p-6 flex flex-col justify-center items-center bg-gray-900">
              {/* Timer */}
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-2">Time</p>
                <p className="text-4xl font-mono">
                  {hours > 0 ? hours + "h" : ""}{" "}
                  {minutes > 0 ? minutes + "m" : ""} {seconds}s {""}{" "}
                  {milliseconds}ms
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-8 w-full max-w-sm">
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

                <div className="text-gray-300 space-y-2 text-sm leading-relaxed">
                  {puzzle.name === "number-matrix" && (
                    <>
                      🧩 <b>Number Matrix</b>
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
                      🎯 <b>Pattern Match</b>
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
                      🧠 <b>Memory Flash</b>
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
                      🃏 <b>Flip Card</b>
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
                      🔍 <b>Find the Unique Number</b>
                      <br />
                      <br />
                      1. All numbers appear twice except one.
                      <br />
                      <br />
                      2. Identify and select the number that appears only once.
                      <br />⚠ Only one attempt is allowed.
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
