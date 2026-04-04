import { useState, useEffect } from "react";
import { generatePuzzleNumber } from "../utils/game/NumberMatrix";
import { generatePatternPuzzle } from "../utils/game/ObjectPatternMatch";
import { generatePuzzleMemory } from "../utils/game/MemoryFlash";
import { generateCardPuzzle } from "../utils/game/FlipCards";
import { generateGuessNumber } from "../utils/game/GuessSingleNumber";
import SingleGame from "../components/SingleGame";
import MemorizePattern from "../assets/MemorizePattern.webp";
import NumberMatrix from "../assets/NumberMatrix.webp";
import MemoryFlip from "../assets/MemoryFlip.webp";
import ObjectP from "../assets/ObjectP.webp";
import GuessSingleNumber from "../assets/UniqueNumber.webp";

export default function Games() {
  let [screen, setScreen] = useState("games");
  let [level, setLevel] = useState(0);
  let [puzzle, setPuzzle] = useState({});
  let puzzleData = {};

  function handleStartGame(game, selectedLevel) {
    const currentLevel = selectedLevel ? selectedLevel : level;
    switch (game) {
      case "number-matrix":
        puzzleData.puzzle = generatePuzzleNumber(currentLevel);
        puzzleData.name = game;
        setPuzzle(puzzleData);
        break;
      case "object-pattern-match":
        puzzleData.puzzle = generatePatternPuzzle(currentLevel);
        puzzleData.name = game;
        setPuzzle(puzzleData);
        break;
      case "memory-flash":
        puzzleData.puzzle = generatePuzzleMemory(currentLevel);
        puzzleData.name = game;
        setPuzzle(puzzleData);
        break;
      case "flip-cards":
        puzzleData.puzzle = generateCardPuzzle(currentLevel);
        puzzleData.name = game;
        setPuzzle(puzzleData);
        break;
      case "guess-single-number":
        puzzleData.puzzle = generateGuessNumber(currentLevel);
        puzzleData.name = game;
        setPuzzle(puzzleData);
        break;
    }
    setScreen("puzzle");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
      {/* Ambient glow orbs */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      {screen === "games" && (
        <div className="flex flex-col items-center justify-center px-6 pt-28 pb-16 relative z-10">
          {/* Title */}
          <div className="text-center mb-14">
            <h1
              className="text-5xl font-black mb-3
              bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400
              bg-clip-text text-transparent tracking-tight"
            >
              🕹️ Game Library
            </h1>
            <p className="text-slate-500 text-sm tracking-widest uppercase">
              Choose your challenge
            </p>
          </div>

          {/* Game Grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl w-full mb-10">
            {[
              {
                title: "Number Matrix",
                key: "number-matrix",
                img: NumberMatrix,
                desc: "Fill the grid without duplicates",
                tag: "Logic",
                tagColor: "cyan",
              },
              {
                title: "Pattern Match",
                key: "object-pattern-match",
                img: ObjectP,
                desc: "Find the correct pattern match",
                tag: "Visual",
                tagColor: "purple",
              },
              {
                title: "Memory Flash",
                key: "memory-flash",
                img: MemorizePattern,
                desc: "Memorize and recreate the grid",
                tag: "Memory",
                tagColor: "pink",
              },
              {
                title: "Flip Cards",
                key: "flip-cards",
                img: MemoryFlip,
                desc: "Match all pairs using memory",
                tag: "Memory",
                tagColor: "yellow",
              },
              {
                title: "Unique Number",
                key: "guess-single-number",
                img: GuessSingleNumber,
                desc: "Find the number appearing once",
                tag: "Focus",
                tagColor: "green",
              },
            ].map((game, index) => (
              <div
                key={index}
                className="group relative bg-slate-900/70 backdrop-blur-lg
                  border border-purple-500/20
                  rounded-2xl overflow-hidden
                  hover:border-purple-400/50
                  hover:shadow-[0_0_40px_rgba(139,92,246,0.25)]
                  transition-all duration-400 flex flex-col"
              >
                {/* Tag */}
                <div className="absolute top-3 right-3 z-10">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest
                    ${game.tagColor === "cyan" ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" : ""}
                    ${game.tagColor === "purple" ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" : ""}
                    ${game.tagColor === "pink" ? "bg-pink-500/20 text-pink-400 border border-pink-500/30" : ""}
                    ${game.tagColor === "yellow" ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30" : ""}
                    ${game.tagColor === "green" ? "bg-green-500/20 text-green-400 border border-green-500/30" : ""}
                  `}
                  >
                    {game.tag}
                  </span>
                </div>

                {/* Image */}
                <div className="relative overflow-hidden bg-slate-800/50 p-6 flex justify-center items-center border-b border-slate-700/40">
                  <img
                    src={game.img}
                    alt={game.title}
                    className="w-36 h-36 object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-base font-bold mb-1 text-white">
                    {game.title}
                  </p>
                  <p className="text-xs text-slate-500 mb-4 flex-1">
                    {game.desc}
                  </p>

                  {/* Level Select */}
                  <select
                    value={level}
                    className="w-full mb-3 bg-slate-800/80 text-slate-300 text-sm px-3 py-2.5 rounded-xl
                      border border-slate-700 focus:outline-none focus:border-purple-500/70
                      focus:ring-1 focus:ring-purple-500/40 transition-all cursor-pointer"
                    onChange={(e) => setLevel(Number(e.target.value))}
                  >
                    <option value={0}>🟢 Easy</option>
                    <option value={1}>🟡 Medium</option>
                    <option value={2}>🔴 Hard</option>
                  </select>

                  {/* Button */}
                  <button
                    onClick={() => handleStartGame(game.key)}
                    className="w-full py-2.5 rounded-xl font-bold text-sm
                      bg-gradient-to-r from-purple-500 to-cyan-500
                      hover:from-cyan-500 hover:to-purple-500
                      hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]
                      hover:scale-[1.02]
                      transition-all duration-300"
                  >
                    ▶ Play Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {screen === "puzzle" && (
        <SingleGame
          puzzle={puzzle}
          handleLevelChange={handleStartGame}
          setScreen={setScreen}
        />
      )}
    </div>
  );
}
