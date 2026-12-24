import { ArrowRight, Clock3, Flag } from "lucide-react";

export default function PuzzleResultModal({
  type = "success", // "success" | "failed"
  scoreData,
  puzzleNo,
  onNext,
  onGiveUp,
}) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50">
      <div
        className="relative bg-slate-900/90 backdrop-blur-xl text-white w-[90%] max-w-md
        rounded-2xl p-8 shadow-[0_0_50px_rgba(139,92,246,0.35)]
        border border-purple-500/30"
      >
        {/* Inner glow */}
        <div className="absolute inset-0 rounded-2xl border border-cyan-400/10 pointer-events-none"></div>

        {/* Title */}
        <h2
          className="text-2xl font-extrabold mb-1
          bg-gradient-to-r from-green-400 to-cyan-400
          bg-clip-text text-transparent"
        >
          Puzzle completed
        </h2>

        <p className="text-slate-400 text-sm mb-6">
          Great job! You solved the puzzle
        </p>

        {/* Timer Card */}
        <div
          className="game-panel bg-slate-800/80 border border-cyan-500/20 rounded-xl px-6 py-5 text-center mb-6"
        >
          <p className="flex items-center justify-center gap-2 text-xs text-slate-500 uppercase tracking-widest mb-2">
            <Clock3 size={13} aria-hidden="true" /> Your time
          </p>
          <p className="text-2xl font-mono font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {scoreData.daily_puzzle_data.puzzle_info[puzzleNo - 1].time.hour}h{" "}
            {scoreData.daily_puzzle_data.puzzle_info[puzzleNo - 1].time.min}m{" "}
            {scoreData.daily_puzzle_data.puzzle_info[puzzleNo - 1].time.sec}s{" "}
            {scoreData.daily_puzzle_data.puzzle_info[puzzleNo - 1].time.mili}ms
          </p>
        </div>

        {/* Buttons */}
        <div className="flex justify-between gap-4">
          <button
            onClick={onGiveUp}
            className="button-danger flex-1"
          >
            <Flag size={14} aria-hidden="true" /> Give up
          </button>

          {type === "success" && (
            <button
              onClick={onNext}
              className="button-primary flex-1"
            >
              Next puzzle <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
