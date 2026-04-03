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
    <div className="w-full h-full flex flex-col items-center justify-center text-white">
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
      <h2 className="text-xl font-bold mb-4 text-cyan-400 text-center">
        Find the Unique Number
      </h2>

      {/* Puzzle Grid */}
      <div
        className="grid gap-3 mb-6"
        style={{ gridTemplateColumns: `repeat(${gridCols}, 1fr)` }}
      >
        {showPuzzle &&
          userMat.map((el, index) => (
            <div
              key={index}
              className={`w-14 h-14 md:w-16 md:h-16 flex items-center justify-center 
            rounded-lg font-bold text-lg transition-all duration-300
            ${
              showPuzzle
                ? "bg-indigo-700 text-white shadow-md scale-105"
                : "bg-gray-800 text-gray-300"
            }`}
            >
              {el}
            </div>
          ))}
        {<CircularTimer timeLeft={timeLeft} total={7} />}
      </div>

      {/* Answer Input */}
      {!showPuzzle && (
        <div className="flex flex-col items-center gap-4">
          <input
            type="number"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Enter unique number"
            className="w-48 px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 
            focus:outline-none focus:border-cyan-400 text-center"
          />

          <button
            onClick={onLock}
            className="px-6 py-2 rounded-lg font-semibold text-sm 
            bg-gradient-to-r from-cyan-500 to-purple-600 
            hover:scale-105 hover:shadow-[0_0_15px_rgba(139,92,246,0.6)] 
            transition-all"
          >
            Lock Answer
          </button>
        </div>
      )}
    </div>
  );
}
