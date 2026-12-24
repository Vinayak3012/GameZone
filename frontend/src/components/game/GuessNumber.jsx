import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CircularTimer from "../CircularTimer";
import CryptoJS from "crypto-js";
import { LockKeyhole, Search } from "lucide-react";

function hashAnswer(answer) {
  return CryptoJS.SHA256(answer.toString()).toString();
}

export default function GuessNumber({ options, puzzle }) {
  const [userMat, setUserMat] = useState([]);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPuzzle, setShowPuzzle] = useState(true);
  const [answer, setAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(7);

  useEffect(() => {
    setUserMat([...puzzle.mat]);
    setShowPuzzle(true);
    setAnswer("");
    setTimeLeft(7);
  }, [puzzle]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          queueMicrotask(() => options.start());
          setShowPuzzle(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, [puzzle]);

  const onLock = () => {
    if (hashAnswer(Number(answer)) !== puzzle.ans) {
      setErrorMessage("Wrong Answer!");
      return options.onGiveUp();
    } else {
      options.checkScore();
    }
  };

  // auto grid size
  const gridCols = Math.ceil(Math.sqrt(puzzle.mat.length));

  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-white gap-2">
      {message && (
        <div>
          <PuzzleMessage message={message} setMessage={setMessage} />
        </div>
      )}

      {errorMessage && (
        <div>
          <PuzzleMessage
            message={errorMessage}
            setMessage={setErrorMessage}
            status="error"
          />
        </div>
      )}

      {/* Title */}
      <h2 className="flex items-center justify-center gap-2 text-xl font-bold mb-4 text-center">
        <Search size={21} color="var(--cyan)" aria-hidden="true" />
        Find the unique number
      </h2>

      {showPuzzle && <CircularTimer timeLeft={timeLeft} total={7} />}

      {/* Puzzle Grid */}
      <div
        className="relative grid gap-3 mb-6"
        style={{ gridTemplateColumns: `repeat(${gridCols}, 1fr)` }}
      >
        {showPuzzle &&
          userMat.map((el, index) => (
            <div
              key={index}
              className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center
                rounded-xl font-bold text-lg
                bg-gradient-to-br from-purple-600/80 to-indigo-700/80
                border border-purple-400/30
                shadow-[0_0_12px_rgba(139,92,246,0.3)]
                text-white"
            >
              {el}
            </div>
          ))}
      </div>

      {/* Answer Input */}
      {!showPuzzle && (
        <div className="flex flex-col items-center gap-4">
          <p className="text-slate-400 text-sm">
            Enter the number that appeared only once:
          </p>
          <input
            type="number"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Your answer..."
            className="game-input w-52 text-center text-lg font-bold"
          />

          <button
            onClick={onLock}
            className="button-primary"
          >
            <LockKeyhole size={15} aria-hidden="true" /> Lock answer
          </button>
        </div>
      )}
    </div>
  );
}
