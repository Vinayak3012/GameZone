import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CryptoJS from "crypto-js";

function hashAnswer(answer) {
  return CryptoJS.SHA256(answer.toString()).toString();
}

export default function NumberMatrix({ options, puzzle }) {
  let [userMat, setUserMat] = useState([]);
  let [message, setMessage] = useState("");
  let [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setUserMat(puzzle.mat.map((row) => [...row]));
  }, [puzzle]);

  useEffect(() => {
    options.start();
  }, [puzzle]);

  const handlePuzzleChange = (rowIndex, colIndex, value) => {
    let temp = userMat.map((row) => [...row]);
    value++;
    if (value > puzzle.mat[0].length) {
      value = 1;
    }
    temp[rowIndex][colIndex] = value;
    setUserMat(temp);
  };

  function checkPuzzleAnswer() {
    options.pause();
    //no field is zero
    for (let row of userMat) {
      for (let col of row) {
        if (col === 0) {
          options.start();
          return setErrorMessage("Please Ensure All Cells are Field ");
        }
      }
    }

    //check answer
    if (hashAnswer(userMat) !== puzzle.ans) {
      options.start();
      return setErrorMessage("Answer Is Wrong!");
    }

    options.checkScore();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-950 to-black flex flex-col items-center justify-center p-6 text-white">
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

      {/* Game Title */}
      <h1 className="text-3xl font-extrabold mb-8 tracking-wider bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        Number Matrix Challenge
      </h1>

      {/* Puzzle Board */}
      <div className="bg-white/5 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-6 shadow-[0_0_40px_rgba(0,255,255,0.15)]">
        {userMat.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-5 mb-3">
            {row.map((value, colIndex) => {
              const isEditable = puzzle.mat[rowIndex][colIndex] === 0;

              return (
                <div
                  key={colIndex}
                  className={`group relative h-16 w-16 flex flex-col items-center justify-center rounded-xl font-bold text-lg transition-all duration-300
  
                    ${
                      isEditable
                        ? "bg-slate-800 border border-purple-500/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.6)]"
                        : "bg-slate-700 border border-cyan-500/40"
                    }`}
                >
                  {/* Number */}
                  <span className="z-10">{value == 0 ? "" : value}</span>

                  {/* Switch Button (Only for editable cells) */}
                  {isEditable && (
                    <button
                      onClick={() =>
                        handlePuzzleChange(rowIndex, colIndex, value)
                      }
                      className="absolute bottom-1 text-[10px] px-2 py-0.5 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105"
                    >
                      Switch
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Check Answer Button */}
      <button
        onClick={checkPuzzleAnswer}
        className="mt-8 px-8 py-3 rounded-xl font-semibold text-lg bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.7)] transition-all duration-300"
      >
        Check Answer
      </button>
    </div>
  );
}
