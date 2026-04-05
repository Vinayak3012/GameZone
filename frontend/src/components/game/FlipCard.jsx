import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CircularTimer from "../CircularTimer";

function getCardSize(total) {
  if (total >= 100) return 32; // 10x10 pairs
  if (total >= 64) return 38; // 8x8
  if (total >= 36) return 46; // 6x6
  if (total >= 16) return 56; // 4x4
  return 64;
}

export default function FlipCard({ options, puzzle }) {
  const [userMat, setUserMat] = useState([]);
  const [flipCount, setFlipCount] = useState(1);
  const [previousIndex, setPreviousIndex] = useState(null);
  const [showPuzzle, setShowPuzzle] = useState(true);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    setUserMat(puzzle.mat.map((el) => ({ mat: el, flip: false })));
    setShowPuzzle(true);
    setTimeLeft(5);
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
    return () => clearInterval(interval);
  }, [puzzle]);

  const handleCardFlip = (index) => {
    if (index === previousIndex || userMat[index].flip) return;
    let temp = [...userMat];
    if (flipCount === 1) {
      temp[index].flip = true;
      setFlipCount(2);
      setPreviousIndex(index);
    } else {
      temp[index].flip = true;
      if (temp[index].mat === temp[previousIndex].mat) {
        setFlipCount(1);
        setPreviousIndex(null);
      } else {
        setTimeout(() => {
          temp[index].flip = false;
          temp[previousIndex].flip = false;
          setUserMat([...temp]);
        }, 600);
        setFlipCount(1);
        setPreviousIndex(null);
      }
    }
    setUserMat([...temp]);
  };

  function checkPuzzleAnswer() {
    options.pause();
    for (let row of userMat) {
      if (!row.flip) {
        options.start();
        return setErrorMessage("Flip all cards first!");
      }
    }
    options.checkScore();
  }

  const gridCols = Math.ceil(Math.sqrt(userMat.length));
  const cardPx = getCardSize(userMat.length);
  const gap = cardPx >= 56 ? 10 : cardPx >= 46 ? 7 : 5;
  const fontSize =
    cardPx >= 56
      ? "text-lg"
      : cardPx >= 46
        ? "text-sm"
        : cardPx >= 38
          ? "text-xs"
          : "text-[10px]";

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

      <h2 className="text-lg sm:text-2xl font-bold mb-3 text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
        🃏 Memory Flip
      </h2>

      <span
        className="mb-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest
        bg-slate-800 border border-cyan-500/30 text-cyan-400"
      >
        {userMat.length} Cards
      </span>

      {/* Preview grid */}
      {showPuzzle && (
        <div className="relative w-full overflow-auto no-scrollbar flex justify-center">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${gridCols}, ${cardPx}px)`,
              gap: `${gap}px`,
            }}
          >
            {userMat.map((el, index) => (
              <div
                key={index}
                style={{ width: `${cardPx}px`, height: `${cardPx}px` }}
                className={`flex items-center justify-center rounded-xl font-bold ${fontSize}
                  bg-gradient-to-br from-purple-600/80 to-cyan-600/80
                  border border-purple-400/30
                  shadow-[0_0_8px_rgba(139,92,246,0.3)] text-white`}
              >
                {el.mat}
              </div>
            ))}
            <CircularTimer timeLeft={timeLeft} total={5} />
          </div>
        </div>
      )}

      {/* Game grid */}
      {!showPuzzle && (
        <div className="w-full overflow-auto no-scrollbar flex justify-center">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${gridCols}, ${cardPx}px)`,
              gap: `${gap}px`,
            }}
          >
            {userMat.map((el, index) => (
              <div
                key={index}
                onClick={() => handleCardFlip(index)}
                style={{ width: `${cardPx}px`, height: `${cardPx}px` }}
                className="perspective cursor-pointer select-none"
              >
                <div
                  className={`relative w-full h-full transition-transform duration-500 ${el.flip ? "rotate-y-180" : ""}`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Front */}
                  <div
                    className={`absolute w-full h-full bg-slate-700/80 border border-slate-600
                    rounded-xl flex items-center justify-center backface-hidden ${fontSize}
                    hover:border-purple-500/50 hover:bg-slate-700 transition-colors`}
                  >
                    ?
                  </div>
                  {/* Back */}
                  <div
                    className={`absolute w-full h-full bg-gradient-to-br from-cyan-500 to-purple-600
                      border border-cyan-400/40 rounded-xl flex items-center justify-center
                      ${fontSize} font-bold rotate-y-180
                      shadow-[0_0_10px_rgba(0,255,255,0.25)]`}
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    {el.mat}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!showPuzzle && (
        <button
          onClick={checkPuzzleAnswer}
          className="mt-5 px-8 py-3 rounded-xl font-bold text-sm
            bg-gradient-to-r from-cyan-500 to-purple-600
            hover:from-purple-500 hover:to-cyan-500
            hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]
            transition-all duration-300"
        >
          ✅ Check Match
        </button>
      )}
    </div>
  );
}
