export default function ChallengeCompleteModal({
  scoreData,
  onClose,
  puzzleNo,
}) {
  // Calculate total time

  let challengeStatus = scoreData.daily_puzzle_data.puzzle_info.some((el) => el.status === false);

  const totalMinutes = scoreData.daily_puzzle_data.puzzle_info.reduce(
    (sum, p) => sum + (p.time?.min || 0),
    0,
  );

  const totalSeconds = scoreData.daily_puzzle_data.puzzle_info.reduce(
    (sum, p) => sum + (p.time?.sec || 0),
    0,
  );

  const totalMilliseconds = scoreData.daily_puzzle_data.puzzle_info.reduce(
    (sum, p) => sum + (p.time?.mili || 0),
    0,
  );

  const totalHours = scoreData.daily_puzzle_data.puzzle_info.reduce(
    (sum, p) => sum + (p.time?.hour || 0),
    0,
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-900 text-white w-[95%] max-w-3xl rounded-2xl p-8 shadow-2xl">
        {/* Header */}

        {!challengeStatus && (
          <>
            <h2 className="text-3xl font-bold text-center text-green-400 mb-2">
              🎉 Congratulations!
            </h2>

            <p className="text-center text-gray-300 mb-6">
              You successfully completed today’s challenge!
            </p>
          </>
        )}

        {challengeStatus && (
          <>
            <h2 className="text-3xl font-bold text-center text-red-400 mb-2">
              Unfornuetly!! you failed this challenge.
            </h2>
          </>
        )}

        {/* Table */}
        <div className="overflow-auto no-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-700 text-gray-400">
                <th className="py-3">Puzzle</th>
                <th className="py-3">Status</th>
                <th className="py-3">
                  Time {scoreData.daily_puzzle_data.puzzle_info[puzzleNo].time.hour}h {scoreData.daily_puzzle_data.puzzle_info[puzzleNo].time.min}m {scoreData.daily_puzzle_data.puzzle_info[puzzleNo].time.sec}s {scoreData.daily_puzzle_data.puzzle_info[puzzleNo].time.mili}ms
                </th>
              </tr>
            </thead>
            <tbody>
              {scoreData.daily_puzzle_data.puzzle_info.map((puzzle, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-800 hover:bg-gray-800 transition"
                >
                  <td className="py-3">{puzzle.name}</td>
                  <td
                    className={`py-3 font-semibold ${
                      puzzle.status ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {puzzle.status ? "Completed" : "Failed"}
                  </td>
                  <td className="py-3">
                    {puzzle.time?.hour}h {puzzle.time?.min}m {puzzle.time?.sec}s {puzzle.time?.mili}ms
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Total Time */}
        <div className="mt-6 text-center text-lg">
          <span className="text-gray-400">Total Time: </span>
          <span className="font-mono text-indigo-400">
            {totalHours}h {totalMinutes}m {totalSeconds}s {totalMilliseconds}ms
          </span>
        </div>

        {/* Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={onClose}
            className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-xl font-semibold transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
