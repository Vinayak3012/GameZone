import { useState } from "react";

export default function SinglePuzzleResult({ onNext, time, onClose }) {
  const [step, setStep] = useState("result");

  const formatTime = () => {
    const ms = time % 1000;
    const totalSeconds = Math.floor(time / 1000);
    const sec = totalSeconds % 60;
    const min = Math.floor(totalSeconds / 60) % 60;
    const hr = Math.floor(totalSeconds / 3600);

    return `${hr}h ${min}m ${sec}s ${ms}ms`;
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div
        className="relative w-[90%] max-w-md 
  bg-slate-900/80 backdrop-blur-xl
  border border-purple-500/20
  rounded-2xl shadow-[0_0_40px_rgba(139,92,246,0.3)]
  p-6 text-center text-white"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white text-lg"
        >
          ✕
        </button>

        {step === "result" && (
          <>
            {/* Title */}
            <h2
              className="text-2xl font-extrabold mb-2
        bg-gradient-to-r from-green-400 to-cyan-400
        bg-clip-text text-transparent"
            >
              🎉 Puzzle Completed!
            </h2>

            <p className="text-gray-400 mb-5">
              Great job! You solved the puzzle
            </p>

            {/* Time Card */}
            <div
              className="bg-slate-800/80 border border-cyan-400/20
        rounded-xl p-4 mb-6
        shadow-[0_0_15px_rgba(0,255,255,0.2)]"
            >
              <p className="text-xs text-gray-400 mb-1">⏱ Your Time</p>

              <p className="text-xl font-bold text-cyan-400">{formatTime()}</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                onClick={onClose}
                className="flex-1 py-2 rounded-lg
            bg-slate-700 hover:bg-slate-600
            transition"
              >
                Back
              </button>

              <button
                onClick={() => setStep("level")}
                className="flex-1 py-2 rounded-lg font-semibold
            bg-gradient-to-r from-purple-500 to-cyan-500
            hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]
            transition-all"
              >
                Next →
              </button>
            </div>
          </>
        )}

        {step === "level" && (
          <>
            {/* Title */}
            <h2 className="text-xl font-bold mb-5 text-purple-400">
              🎯 Select Difficulty
            </h2>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => onNext(0)}
                className="py-3 rounded-xl font-semibold
            bg-green-500/20 border border-green-400/30
            hover:bg-green-500/30 hover:shadow-[0_0_15px_rgba(34,197,94,0.6)]
            transition"
              >
                🟢 Easy
              </button>

              <button
                onClick={() => onNext(1)}
                className="py-3 rounded-xl font-semibold
            bg-yellow-500/20 border border-yellow-400/30
            hover:bg-yellow-500/30 hover:shadow-[0_0_15px_rgba(234,179,8,0.6)]
            transition"
              >
                🟡 Medium
              </button>

              <button
                onClick={() => onNext(2)}
                className="py-3 rounded-xl font-semibold
            bg-red-500/20 border border-red-400/30
            hover:bg-red-500/30 hover:shadow-[0_0_15px_rgba(239,68,68,0.6)]
            transition"
              >
                🔴 Hard
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
