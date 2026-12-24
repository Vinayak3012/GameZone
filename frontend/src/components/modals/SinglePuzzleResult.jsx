import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, Target, X } from "lucide-react";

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
          aria-label="Close result"
        >
          <X size={18} aria-hidden="true" />
        </button>

        {step === "result" && (
          <>
            {/* Title */}
            <h2
              className="text-2xl font-extrabold mb-2
        bg-gradient-to-r from-green-400 to-cyan-400
        bg-clip-text text-transparent"
            >
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={22} /> Puzzle completed
              </span>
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
              <p className="flex items-center justify-center gap-2 text-xs text-gray-400 mb-1">
                <Clock3 size={13} aria-hidden="true" /> Your time
              </p>

              <p className="text-xl font-bold text-cyan-400">{formatTime()}</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                onClick={onClose}
                className="button-secondary flex-1"
              >
                Back
              </button>

              <button
                onClick={() => setStep("level")}
                className="button-primary flex-1"
              >
                Next <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </>
        )}

        {step === "level" && (
          <>
            {/* Title */}
            <h2 className="text-xl font-bold mb-5 text-purple-400">
              <span className="inline-flex items-center gap-2">
                <Target size={19} aria-hidden="true" /> Select difficulty
              </span>
            </h2>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => onNext(0)}
                className="button-secondary"
              >
                Easy
              </button>

              <button
                onClick={() => onNext(1)}
                className="button-secondary"
              >
                Medium
              </button>

              <button
                onClick={() => onNext(2)}
                className="button-secondary"
              >
                Hard
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
