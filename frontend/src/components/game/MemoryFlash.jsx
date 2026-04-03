import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CircularTimer from "../CircularTimer";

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

  //  Color mapping (extend if needed)
  const colorMap = {
    1: "bg-red-500",
    2: "bg-blue-500",
    3: "bg-green-500",
    4: "bg-yellow-400",
    5: "bg-purple-500",
    6: "bg-pink-500",
    7: "bg-orange-500",
    8: "bg-teal-500",
  };

  // ⏱ show pattern for 5 sec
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

  function onSwitch(row, col, val) {
    let temp = userMat.map((r) => [...r]);
    val++;
    if (val > userMat[0].length) {
      val = 1;
    }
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
      for (let j = 0; j < userMat.length; j++) {
        if (userMat[i][j] !== puzzle.ans[i][j]) {
          options.start();
          return setErrorMessage("Wrong answer!");
        }
      }
    }

    // console.log("correct!");
    options.checkScore();
  }

  const gridSize = puzzleMat.length;

  return (
    <div className="flex flex-col items-center justify-center h-full">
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
      <h2 className="text-2xl font-bold mb-6 text-cyan-400">
        {showPuzzle ? "Memorize the Pattern" : "Recreate the Pattern"}
      </h2>

      {/* GRID */}
      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
        }}
      >
        {(showPuzzle ? puzzleMat : userMat).map((row, rowIndex) =>
          row.map((col, colIndex) => {
            const colorClass = colorMap[col] || "bg-gray-800";

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                onClick={() => !showPuzzle && onSwitch(rowIndex, colIndex, col)}
                className={`
                  w-16 h-16 md:w-20 md:h-20 
                  flex items-center justify-center 
                  rounded-xl font-bold text-lg cursor-pointer
                  transition-all duration-300 shadow-md

                  ${
                    showPuzzle
                      ? `${colorClass} text-white scale-105 shadow-lg`
                      : col === 0
                        ? "bg-gray-800 hover:bg-gray-700"
                        : `${colorClass} text-white hover:scale-110`
                  }
                `}
              >
                {showPuzzle ? "" : ""}
              </div>
            );
          }),
        )}
      </div>

      {showPuzzle && <CircularTimer timeLeft={timeLeft} total={10} />}

      {/* Legend (helps user remember colors) */}
      <div className="flex gap-3 mt-6 flex-wrap justify-center">
        {Object.entries(colorMap).map(([num, color]) => (
          <div
            key={num}
            className={`w-8 h-8 rounded flex items-center justify-center text-sm font-bold text-white ${color}`}
          >
            {""}
          </div>
        ))}
      </div>

      {/* Button */}
      {!showPuzzle && (
        <button
          onClick={checkPuzzleAnswer}
          className="mt-10 px-10 py-3 rounded-xl font-semibold text-lg 
          bg-gradient-to-r from-cyan-500 to-purple-600 
          hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.7)] 
          transition-all duration-300"
        >
          Check Answer
        </button>
      )}
    </div>
  );
}
