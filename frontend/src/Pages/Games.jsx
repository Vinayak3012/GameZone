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
    <div
      className="min-h-screen 
    bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white mt-25"
    >
      {screen === "games" && (
        <div className="flex flex-col items-center justify-center px-6 ">
          {/* Title */}
          <h1
            className="text-4xl font-extrabold mb-12
      bg-gradient-to-r from-cyan-400 to-purple-500 
      bg-clip-text text-transparent"
          >
            🎮 Games
          </h1>

          {/* Game Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full mb-10">
            {/* Game Card */}
            {[
              {
                title: "Number Matrix",
                key: "number-matrix",
                img: NumberMatrix,
              },
              {
                title: "Pattern Match",
                key: "object-pattern-match",
                img: ObjectP,
              },
              {
                title: "Memory Flash",
                key: "memory-flash",
                img: MemorizePattern,
              },
              {
                title: "Flip Cards",
                key: "flip-cards",
                img: MemoryFlip,
              },
              {
                title: "Unique Number",
                key: "guess-single-number",
                img: GuessSingleNumber,
              },
            ].map((game, index) => (
              <div
                key={index}
                className="bg-slate-900/70 backdrop-blur-lg 
            border border-purple-500/20 
            rounded-2xl p-5 
            hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]
            transition-all duration-300 flex flex-col items-center"
              >
                {/* Image */}
                <img
                  src={game.img}
                  alt={game.title}
                  className="w-50 h-50 object-contain mb-4"
                />

                {/* Title */}
                <p className="text-lg font-semibold mb-3 text-center">
                  {game.title}
                </p>

                {/* Level Select */}
                <select
                  className="w-full mb-3 bg-slate-800 text-white px-3 py-2 rounded-lg
              focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  onChange={(e) => setLevel(Number(e.target.value))}
                >
                  <option value="0">Easy</option>
                  <option value="1">Medium</option>
                  <option value="2">Hard</option>
                </select>

                {/* Button */}
                <button
                  onClick={() => handleStartGame(game.key)}
                  className="w-full py-2 rounded-lg font-semibold
              bg-gradient-to-r from-purple-500 to-cyan-500
              hover:shadow-[0_0_20px_rgba(0,255,255,0.6)]
              transition-all"
                >
                  Play
                </button>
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
