import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CryptoJS from "crypto-js";

function hashAnswer(answer) {
  return CryptoJS.SHA256(answer.toString()).toString();
}

// Compute cell sizing class based on grid dimension
function getCellSize(n) {
  if (n >= 13) return { cell: "text-[9px]", gap: "gap-0.5", padding: "p-2" };
  if (n >= 10) return { cell: "text-[10px]", gap: "gap-1", padding: "p-3" };
  if (n >= 7) return { cell: "text-xs", gap: "gap-1.5", padding: "p-3" };
  if (n >= 5) return { cell: "text-sm", gap: "gap-2", padding: "p-4" };
  return { cell: "text-base", gap: "gap-2.5", padding: "p-5" };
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
    if (value > puzzle.mat[0].length) value = 1;
    temp[rowIndex][colIndex] = value;
    setUserMat(temp);
  };

  function checkPuzzleAnswer() {
    options.pause();
    for (let row of userMat) {
      for (let col of row) {
        if (col === 0) {
          options.start();
          return setErrorMessage("Please fill all cells");
        }
      }
    }
    if (hashAnswer(userMat) !== puzzle.ans) {
      options.start();
      return setErrorMessage("Answer is wrong!");
    }
    options.checkScore();
  }

  const gridN = userMat[0]?.length || 4;
  const sz = getCellSize(gridN);

  // Compute cell pixel size responsively: fill available container width
  // We use a CSS custom property approach via inline style on the grid container
  const maxCellPx =
    gridN >= 13
      ? 28
      : gridN >= 10
        ? 34
        : gridN >= 7
          ? 42
          : gridN >= 5
            ? 52
            : 64;
  const minCellPx =
    gridN >= 13
      ? 22
      : gridN >= 10
        ? 26
        : gridN >= 7
          ? 32
          : gridN >= 5
            ? 40
            : 48;

  return (
    <div className="flex flex-col items-center justify-start md:justify-center min-h-full w-full text-white py-4 px-2">
      {message && <PuzzleMessage message={message} setMessage={setMessage} />}
      {errorMessage && (
        <PuzzleMessage
          message={errorMessage}
          setMessage={setErrorMessage}
          status="error"
        />
      )}

      {/* Title */}
      <h1 className="text-lg sm:text-2xl font-extrabold mb-4 tracking-wide bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent text-center">
        🧩 Number Matrix Challenge
      </h1>

      {/* Grid size badge */}
      <span
        className="mb-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest
        bg-slate-800 border border-cyan-500/30 text-cyan-400"
      >
        {gridN} × {gridN} Grid
      </span>

      {/* Scrollable grid wrapper for very large grids on small screens */}
      <div className="w-full overflow-auto no-scrollbar flex justify-center">
        <div
          className={`bg-white/5 backdrop-blur-md border border-cyan-500/30 rounded-2xl
            shadow-[0_0_30px_rgba(0,255,255,0.1)] inline-block ${sz.padding}`}
        >
          {userMat.map((row, rowIndex) => (
            <div key={rowIndex} className={`flex ${sz.gap} mb-[3px] last:mb-0`}>
              {row.map((value, colIndex) => {
                const isEditable = puzzle.mat[rowIndex][colIndex] === 0;
                return (
                  <div
                    key={colIndex}
                    onClick={() =>
                      isEditable &&
                      handlePuzzleChange(rowIndex, colIndex, value)
                    }
                    style={{
                      width: `${maxCellPx}px`,
                      height: `${maxCellPx}px`,
                      minWidth: `${minCellPx}px`,
                      minHeight: `${minCellPx}px`,
                    }}
                    className={`
                      flex items-center justify-center rounded-lg font-bold ${sz.cell}
                      transition-all duration-200 select-none
                      ${
                        isEditable
                          ? "bg-slate-800 border border-purple-500/50 cursor-pointer hover:bg-slate-700 hover:border-purple-400 hover:shadow-[0_0_8px_rgba(168,85,247,0.5)] active:scale-95"
                          : "bg-slate-700/80 border border-cyan-500/30 cursor-default text-cyan-200"
                      }
                    `}
                  >
                    {value === 0 ? (
                      <span className="text-slate-600 text-[8px]">·</span>
                    ) : (
                      <span>{value}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Hint for small grids */}
      {gridN <= 6 && (
        <p className="mt-3 text-[10px] text-slate-600 text-center">
          Tap editable cells to cycle values
        </p>
      )}

      {/* Check Answer Button */}
      <button
        onClick={checkPuzzleAnswer}
        className="mt-6 px-8 py-3 rounded-xl font-bold text-sm
          bg-gradient-to-r from-cyan-500 to-purple-600
          hover:from-purple-500 hover:to-cyan-500
          hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.7)]
          transition-all duration-300"
      >
        ✅ Check Answer
      </button>
    </div>
  );
}
