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
          🎉 Puzzle Completed!
        </h2>

        <p className="text-slate-400 text-sm mb-6">
          Great job! You solved the puzzle
        </p>

        {/* Timer Card */}
        <div
          className="bg-slate-800/80 border border-cyan-500/20 rounded-xl px-6 py-5 text-center
          shadow-[0_0_20px_rgba(0,255,255,0.1)] mb-6"
        >
          <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">
            ⏱ Your Time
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
            className="flex-1 bg-gradient-to-r from-red-600 to-rose-600
              hover:from-red-500 hover:to-rose-500
              py-2.5 rounded-xl font-bold text-sm
              hover:scale-105 hover:shadow-[0_0_18px_rgba(239,68,68,0.5)]
              border border-red-500/30
              transition-all duration-300"
          >
            🏳️ Give Up
          </button>

          {type === "success" && (
            <button
              onClick={onNext}
              className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500
                hover:from-cyan-500 hover:to-purple-500
                py-2.5 rounded-xl font-bold text-sm
                hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]
                transition-all duration-300"
            >
              Next Puzzle →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
