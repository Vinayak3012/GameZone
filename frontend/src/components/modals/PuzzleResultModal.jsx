import { getUser } from "../../config/idb";

export default function PuzzleResultModal({
  type = "success", // "success" | "failed"
  seconds,
  milliseconds,
  scoreData,
  puzzleNo,
  onNext,
  onGiveUp,
}) {
  console.log(puzzleNo);
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-900 text-white w-[90%] max-w-md rounded-2xl p-8 shadow-2xl relative">
        {/* Title */}
        <h2
          className={`text-2xl font-bold text-center ${
            type === "success" ? "text-green-400" : "text-red-400"
          }`}
        >
          {type === "success" ? "🎉 Congratulations!" : "❌ Challenge Failed"}
        </h2>

        {/* Timer */}
        <p className="mt-6 text-6xl text-center font-mono">
          {seconds}.{milliseconds}
        </p>

        {/* Score Info */}
        {scoreData && (
          <div className="mt-6 text-center text-gray-300 space-y-2">
            <p>
              <span className="font-semibold text-white">Name:</span>{" "}
              {scoreData.name}
            </p>
            <p>
              <span className="font-semibold text-white">Time:</span>{" "}
              {scoreData.daily_puzzle_data.puzzle_info[puzzleNo-1].time.min} &{" "}
              {scoreData.daily_puzzle_data.puzzle_info[puzzleNo-1].time.sec} &{" "}
              {scoreData.daily_puzzle_data.puzzle_info[puzzleNo-1].time.mili}
            </p>
          </div>
        )}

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
              Next Challenge
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
