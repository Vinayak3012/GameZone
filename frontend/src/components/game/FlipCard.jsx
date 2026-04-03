import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CircularTimer from "../CircularTimer";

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

    return () => clearInterval(interval); // cleanup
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
        return setErrorMessage("Flip all cards!");
      }
    }
    // setMessage(" Perfect Match!");
    options.checkScore();
  }

  const gridCols = Math.ceil(Math.sqrt(userMat.length));

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* Message */}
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
      <h2 className="text-xl font-bold mb-4 text-cyan-400">Memory Flip</h2>

      {/* Preview */}
      {showPuzzle && (
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: `repeat(${gridCols}, 1fr)` }}
        >
          {userMat.map((el, index) => (
            <div
              key={index}
              className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center 
              rounded-lg bg-indigo-600 text-sm font-bold shadow"
            >
              {el.mat}
            </div>
          ))}

          {<CircularTimer timeLeft={timeLeft} total={5} />}
        </div>
      )}

      {/* Game Grid */}
      {!showPuzzle && (
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: `repeat(${gridCols}, 1fr)` }}
        >
          {userMat.map((el, index) => (
            <div
              key={index}
              onClick={() => handleCardFlip(index)}
              className="w-14 h-14 md:w-16 md:h-16 perspective cursor-pointer"
            >
              <div
                className={`relative w-full h-full duration-500 transform ${
                  el.flip ? "rotate-y-180" : ""
                }`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front */}
                <div className="absolute w-full h-full bg-gray-800 rounded-lg flex items-center justify-center backface-hidden text-sm">
                  ?
                </div>

                {/* Back */}
                <div
                  className="absolute w-full h-full bg-gradient-to-br from-cyan-500 to-purple-600 
                  rounded-lg flex items-center justify-center text-sm font-bold rotate-y-180"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  {el.mat}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Button */}
      {!showPuzzle && (
        <button
          onClick={checkPuzzleAnswer}
          className="mt-6 px-6 py-2 rounded-lg font-semibold text-sm 
          bg-gradient-to-r from-cyan-500 to-purple-600 
          hover:scale-105 transition-all"
        >
          Check
        </button>
      )}
    </div>
  );
}
