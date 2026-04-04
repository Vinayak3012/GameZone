import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CircularTimer from "../CircularTimer";
import CryptoJS from "crypto-js";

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
      <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent text-center">
        🔍 Find the Unique Number
      </h2>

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
        {showPuzzle && <CircularTimer timeLeft={timeLeft} total={7} />}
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
            className="w-52 px-4 py-3 rounded-xl
              bg-slate-800/80 border border-slate-700
              focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30
              text-center text-white text-lg font-bold
              outline-none transition-all duration-300"
          />

          <button
            onClick={onLock}
            className="px-8 py-2.5 rounded-xl font-bold text-sm
              bg-gradient-to-r from-cyan-500 to-purple-600
              hover:from-purple-500 hover:to-cyan-500
              hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]
              transition-all duration-300"
          >
            🔒 Lock Answer
          </button>
        </div>
      )}
    </div>
  );
}
