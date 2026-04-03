export default function PuzzleResultModal({
  type = "success", // "success" | "failed"
  scoreData,
  puzzleNo,
  onNext,
  onGiveUp,
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-900 text-white w-[90%] max-w-md rounded-2xl p-8 shadow-2xl relative">
        {/* Title */}
        <h2
          className="text-2xl font-extrabold mb-2
        bg-gradient-to-r from-green-400 to-cyan-400
        bg-clip-text text-transparent"
        >
          🎉 Puzzle Completed!
        </h2>

        <p className="text-gray-400 mb-5">Great job! You solved the puzzle</p>

        {/* Timer */}
        <p className="mt-6 text-3xl text-center font-mono">
          {scoreData.daily_puzzle_data.puzzle_info[puzzleNo - 1].time.hour}h{" "}
          {scoreData.daily_puzzle_data.puzzle_info[puzzleNo - 1].time.min}m{" "}
          {scoreData.daily_puzzle_data.puzzle_info[puzzleNo - 1].time.sec}s{" "}
          {scoreData.daily_puzzle_data.puzzle_info[puzzleNo - 1].time.mili}ms
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-between gap-4">
          <button
            onClick={onGiveUp}
            className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded-lg font-semibold transition"
          >
            Give Up
          </button>

          {type === "success" && (
            <button
              onClick={onNext}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 py-2 rounded-lg font-semibold transition"
            >
              Next Puzzle
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
