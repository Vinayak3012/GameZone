import { useState } from "react";
import { ArrowRight, Gamepad2 } from "lucide-react";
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

const games = [
  {
    title: "Number Matrix",
    key: "number-matrix",
    img: NumberMatrix,
    desc: "Complete each grid with sharp logic and careful planning.",
    category: "Logic",
  },
  {
    title: "Pattern Match",
    key: "object-pattern-match",
    img: ObjectP,
    desc: "Spot the visual sequence and find what comes next.",
    category: "Visual",
  },
  {
    title: "Memory Flash",
    key: "memory-flash",
    img: MemorizePattern,
    desc: "Study the color pattern, then recreate it from memory.",
    category: "Memory",
  },
  {
    title: "Flip Cards",
    key: "flip-cards",
    img: MemoryFlip,
    desc: "Find every matching pair in this classic memory test.",
    category: "Memory",
  },
  {
    title: "Unique Number",
    key: "guess-single-number",
    img: GuessSingleNumber,
    desc: "Focus in and identify the number that appears once.",
    category: "Focus",
  },
];

export default function Games() {
  const [screen, setScreen] = useState("games");
  const [level, setLevel] = useState(0);
  const [puzzle, setPuzzle] = useState({});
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
    <div className="game-stage">
      {screen === "games" && (
        <main className="page-shell">
          <header className="page-heading">
            <span className="eyebrow">
              <Gamepad2 size={15} aria-hidden="true" />
              The Game Library
            </span>
            <h1>Find your next challenge.</h1>
            <p>
              Pick a game, set your difficulty, and put your focus to the test.
            </p>
          </header>

          <div className="section-title">
            <div>
              <h2>All games</h2>
              <p>{games.length} games ready to play</p>
            </div>
          </div>

          <section className="library-grid" aria-label="Game library">
            {games.map((game) => (
              <article className="library-card" key={game.key}>
                <div className="library-art">
                  <img src={game.img} alt="" />
                  <span className="game-tag">{game.category}</span>
                </div>
                <div className="library-content">
                  <h2>{game.title}</h2>
                  <p>{game.desc}</p>
                  <label className="sr-only" htmlFor={`level-${game.key}`}>
                    {game.title} difficulty
                  </label>
                  <select
                    id={`level-${game.key}`}
                    value={level}
                    onChange={(event) => setLevel(Number(event.target.value))}
                  >
                    <option value={0}>Easy</option>
                    <option value={1}>Medium</option>
                    <option value={2}>Hard</option>
                  </select>
                  <button
                    type="button"
                    className="button-primary"
                    onClick={() => handleStartGame(game.key)}
                  >
                    Play now <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </section>
        </main>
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
