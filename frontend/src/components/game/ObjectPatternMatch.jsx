import ImgBox from "./ImgBox";
import { useState, useEffect } from "react";
import PuzzleMessage from "../PuzzleMessage";
import CryptoJS from "crypto-js";

function hashAnswer(answer) {
  return CryptoJS.SHA256(answer.toString()).toString();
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
    if (puzzle.pattern[0] == "orange") {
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
    if (puzzle.pattern.length === num) {
      num = 0;
    }
    let temp = [...userMat];
    temp[index] = puzzle.pattern[num];
    setUserMat(temp);
  }

  function checkAnswer() {
    options.pause();
    for (let i = 0; i < puzzle.mat.length; i++) {
      if (userMat[i] === "-") {
        options.start();
        return setErrorMessage("Please Ensure All Cells are Field ");
      }
    }

    if (hashAnswer(userMat) !== puzzle.ans) {
      options.start();
      return setErrorMessage("Answer Is Wrong!");
    }

    options.checkScore();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-950 to-black flex flex-col items-center justify-start  text-white">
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

      {/* Game Board Container */}
      <h1 className="text-3xl font-extrabold mb-8 tracking-wider bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        Object Pattern Challenge
      </h1>
      <div
        className="bg-white/5 backdrop-blur-md border border-purple-500/20 
rounded-2xl p-6 shadow-[0_0_40px_rgba(168,85,247,0.15)]
max-w-6xl w-full"
      >
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-4 justify-items-center">
          {userMat.map((el, index) => {
            const isEditable = puzzle.mat[index] === "-";

            return (
              <div
                key={index}
                className="flex flex-col items-center group relative"
              >
                <ImgBox
                  color={colorI ? el : "gray"}
                  img_name={otherI ? el : ""}
                />

                {isEditable && (
                  <button
                    onClick={() => handleObjectChange(el, index)}
                    className="mt-1 text-[10px] px-2 py-0.5 rounded-md
              bg-gradient-to-r from-purple-600 to-cyan-500
              opacity-50 group-hover:opacity-100
              transition-all duration-300
              hover:scale-105"
                  >
                    Switch
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Check Answer Button */}
      <button
        onClick={checkAnswer}
        className="mt-10 px-10 py-3 text-lg font-semibold rounded-xl
    bg-gradient-to-r from-cyan-500 to-purple-600
    hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.7)]
    transition-all duration-300"
      >
        Check Answer
      </button>
    </div>
  );
}
