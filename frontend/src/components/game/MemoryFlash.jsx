import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CircularTimer from "../CircularTimer";

// Responsive cell size based on grid dimension
function getCellSize(n) {
  if (n >= 13) return 26;
  if (n >= 10) return 32;
  if (n >= 7) return 40;
  if (n >= 5) return 52;
  return 64;
}

export default function MemoryFlash({ options, puzzle }) {
  const [puzzleMat, setPuzzleMat] = useState([]);
  const [userMat, setUserMat] = useState([]);
  const [showPuzzle, setShowPuzzle] = useState(true);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    setUserMat(puzzle.mat.map((row) => [...row]));
    setPuzzleMat(puzzle.ans);
    setShowPuzzle(true);
    setTimeLeft(10);
  }, [puzzle]);

  const colorMap = {
    1: { bg: "bg-red-500", border: "border-red-400", label: "R" },
    2: { bg: "bg-blue-500", border: "border-blue-400", label: "B" },
    3: { bg: "bg-green-500", border: "border-green-400", label: "G" },
    4: { bg: "bg-yellow-400", border: "border-yellow-300", label: "Y" },
    5: { bg: "bg-purple-500", border: "border-purple-400", label: "P" },
    6: { bg: "bg-pink-500", border: "border-pink-400", label: "K" },
    7: { bg: "bg-orange-500", border: "border-orange-400", label: "O" },
    8: { bg: "bg-teal-500", border: "border-teal-400", label: "T" },
  };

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
    return () => clearInterval(interval);
  }, [puzzle]);

  function onSwitch(row, col, val) {
    let temp = userMat.map((r) => [...r]);
    val++;
    if (val > Object.keys(colorMap).length) val = 1;
    temp[row][col] = val;
    setUserMat(temp);
  }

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
    for (let i = 0; i < userMat.length; i++) {
      for (let j = 0; j < userMat[i].length; j++) {
        if (userMat[i][j] !== puzzle.ans[i][j]) {
          options.start();
          return setErrorMessage("Wrong answer!");
        }
      }
    }
    options.checkScore();
  }

  const gridSize = puzzleMat.length;
  const cellPx = getCellSize(gridSize);
  const gap = cellPx >= 52 ? 10 : cellPx >= 40 ? 6 : cellPx >= 32 ? 4 : 3;
  const showLabels = cellPx >= 40; // only show letter labels on larger cells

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
      <h2 className="text-lg sm:text-2xl font-bold mb-3 text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
        {showPuzzle ? "🧠 Memorize the Pattern" : "🧠 Recreate the Pattern"}
      </h2>

      {/* Grid size badge */}
      <span
        className="mb-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest
        bg-slate-800 border border-purple-500/30 text-purple-400"
      >
        {gridSize} × {gridSize} Grid
      </span>

      {/* Scrollable grid wrapper */}
      <div className="relative w-full overflow-auto no-scrollbar flex justify-center">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${gridSize}, ${cellPx}px)`,
            gap: `${gap}px`,
          }}
        >
          {(showPuzzle ? puzzleMat : userMat).map((row, rowIndex) =>
            row.map((col, colIndex) => {
              const c = colorMap[col];
              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  onClick={() =>
                    !showPuzzle && onSwitch(rowIndex, colIndex, col)
                  }
                  style={{ width: `${cellPx}px`, height: `${cellPx}px` }}
                  className={`
                    flex items-center justify-center rounded-lg
                    font-bold text-white transition-all duration-200 select-none
                    ${
                      showPuzzle
                        ? `${c?.bg || "bg-slate-700"} border ${c?.border || "border-slate-600"} shadow-md`
                        : col === 0
                          ? "bg-slate-800 border border-slate-600 cursor-pointer hover:bg-slate-700 active:scale-95"
                          : `${c?.bg || "bg-slate-700"} border ${c?.border || "border-slate-600"} cursor-pointer hover:brightness-110 active:scale-95`
                    }
                  `}
                >
                  {showLabels && !showPuzzle && col !== 0 && (
                    <span className="text-[10px] font-black text-white/80">
                      {c?.label}
                    </span>
                  )}
                </div>
              );
            }),
          )}
        </div>

        {showPuzzle && <CircularTimer timeLeft={timeLeft} total={10} />}
      </div>

      {/* Color legend */}
      <div className="flex gap-2 mt-4 flex-wrap justify-center">
        {Object.entries(colorMap).map(([num, c]) => (
          <div
            key={num}
            className={`flex items-center justify-center rounded-md font-bold text-white text-[10px]
              ${c.bg} border ${c.border}`}
            style={{ width: "24px", height: "24px" }}
          >
            {c.label}
          </div>
        ))}
      </div>

      {!showPuzzle && (
        <button
          onClick={checkPuzzleAnswer}
          className="mt-5 px-8 py-3 rounded-xl font-bold text-sm
            bg-gradient-to-r from-cyan-500 to-purple-600
            hover:from-purple-500 hover:to-cyan-500
            hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.7)]
            transition-all duration-300"
        >
          ✅ Check Answer
        </button>
      )}
    </div>
  );
}
