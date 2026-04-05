import ImgBox from "./ImgBox";
import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CryptoJS from "crypto-js";

function hashAnswer(answer) {
  return CryptoJS.SHA256(answer.toString()).toString();
}

// Compute image box size and grid columns based on total items
function getLayout(total) {
  if (total >= 150)
    return { size: 32, cols: "repeat(auto-fill, minmax(32px, 1fr))" };
  if (total >= 100)
    return { size: 40, cols: "repeat(auto-fill, minmax(40px, 1fr))" };
  if (total >= 64)
    return { size: 48, cols: "repeat(auto-fill, minmax(48px, 1fr))" };
  if (total >= 36)
    return { size: 56, cols: "repeat(auto-fill, minmax(56px, 1fr))" };
  if (total >= 20)
    return { size: 64, cols: "repeat(auto-fill, minmax(64px, 1fr))" };
  return { size: 72, cols: "repeat(auto-fill, minmax(72px, 1fr))" };
}

export default function ObjectPatternMatch({ options, puzzle }) {
  let [userMat, setUserMat] = useState([]);
  let [colorI, setColorI] = useState(false);
  let [otherI, setOtherI] = useState(false);
  let [message, setMessage] = useState("");
  let [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setUserMat(puzzle.mat);
  }, [puzzle]);

  useEffect(() => {
    options.start();
    if (puzzle.pattern[0] === "orange") {
      setColorI(true);
      setOtherI(false);
    } else {
      setOtherI(true);
      setColorI(false);
    }
  }, [puzzle]);

  function handleObjectChange(el, index) {
    let num = puzzle.pattern.indexOf(el);
    num++;
    if (puzzle.pattern.length === num) num = 0;
    let temp = [...userMat];
    temp[index] = puzzle.pattern[num];
    setUserMat(temp);
  }

  function checkAnswer() {
    options.pause();
    for (let i = 0; i < puzzle.mat.length; i++) {
      if (userMat[i] === "-") {
        options.start();
        return setErrorMessage("Please fill all cells");
      }
    }
    if (hashAnswer(userMat) !== puzzle.ans) {
      options.start();
      return setErrorMessage("Answer is wrong!");
    }
    options.checkScore();
  }

  const layout = getLayout(userMat.length);
  const btnFontSize =
    layout.size <= 40
      ? "text-[8px]"
      : layout.size <= 56
        ? "text-[9px]"
        : "text-[10px]";
  const btnPadding = layout.size <= 40 ? "px-1 py-px" : "px-2 py-0.5";

  return (
    <div className="flex flex-col items-center justify-start min-h-full w-full text-white py-4 px-2">
      {message && <PuzzleMessage message={message} setMessage={setMessage} />}
      {errorMessage && (
        <PuzzleMessage
          message={errorMessage}
          setMessage={setErrorMessage}
          status="error"
        />
      )}

      {/* Title */}
      <h1
        className="text-lg sm:text-2xl font-extrabold mb-4 tracking-wide text-center
        bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
      >
        🎯 Object Pattern Challenge
      </h1>

      <span
        className="mb-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest
        bg-slate-800 border border-purple-500/30 text-purple-400"
      >
        {userMat.length} Items
      </span>

      {/* Grid */}
      <div className="w-full overflow-auto no-scrollbar">
        <div
          className="bg-white/5 backdrop-blur-md border border-purple-500/20
            rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.12)] p-3 sm:p-5"
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: layout.cols,
              gap: `${Math.max(4, layout.size * 0.08)}px`,
            }}
          >
            {userMat.map((el, index) => {
              const isEditable = puzzle.mat[index] === "-";
              return (
                <div key={index} className="flex flex-col items-center group">
                  <ImgBox
                    color={colorI ? el : "#4b5563"}
                    img_name={otherI ? el : ""}
                    size={layout.size}
                  />
                  {isEditable && (
                    <button
                      onClick={() => handleObjectChange(el, index)}
                      className={`mt-1 ${btnPadding} rounded-md font-bold ${btnFontSize}
                        bg-gradient-to-r from-purple-600 to-cyan-500
                        opacity-60 group-hover:opacity-100
                        transition-all duration-300 hover:scale-105 leading-tight`}
                    >
                      ↻
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Check Answer Button */}
      <button
        onClick={checkAnswer}
        className="mt-6 px-8 py-3 text-sm font-bold rounded-xl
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
