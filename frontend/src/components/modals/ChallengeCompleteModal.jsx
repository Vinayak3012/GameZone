export default function ChallengeCompleteModal({
  scoreData,
  onClose,
  puzzleNo,
}) {
  // Calculate total time

  let challengeStatus = scoreData.daily_puzzle_data.puzzle_info.some(
    (el) => el.status === false,
  );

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
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50">
      <div
        className="relative bg-slate-900/90 backdrop-blur-xl text-white w-[95%] max-w-3xl
        rounded-2xl p-8 shadow-[0_0_60px_rgba(139,92,246,0.3)]
        border border-purple-500/30"
      >
        {/* Inner glow border */}
        <div className="absolute inset-0 rounded-2xl border border-cyan-400/10 pointer-events-none"></div>

        {/* Header */}
        {!challengeStatus && (
          <>
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">🎉</div>
              <h2 className="text-3xl font-black bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                Congratulations!
              </h2>
              <p className="text-slate-400 text-sm">
                You successfully completed today's challenge!
              </p>
            </div>
          </>
        )}

        {challengeStatus && (
          <>
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">😔</div>
              <h2 className="text-3xl font-black bg-gradient-to-r from-red-400 to-rose-500 bg-clip-text text-transparent mb-2">
                Challenge Failed
              </h2>
              <p className="text-slate-400 text-sm">Better luck next time!</p>
            </div>
          </>
        )}

        {/* Table */}
        <div className="overflow-auto no-scrollbar rounded-xl border border-slate-700/50 mb-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/80 text-slate-400 text-xs uppercase tracking-widest">
                <th className="py-3 px-4 border-b border-slate-700">Puzzle</th>
                <th className="py-3 px-4 border-b border-slate-700">Status</th>
                <th className="py-3 px-4 border-b border-slate-700">
                  Time &nbsp;
                  <span className="text-cyan-400 font-mono normal-case">
                    {
                      scoreData.daily_puzzle_data.puzzle_info[puzzleNo].time
                        .hour
                    }
                    h{" "}
                    {scoreData.daily_puzzle_data.puzzle_info[puzzleNo].time.min}
                    m{" "}
                    {scoreData.daily_puzzle_data.puzzle_info[puzzleNo].time.sec}
                    s{" "}
                    {
                      scoreData.daily_puzzle_data.puzzle_info[puzzleNo].time
                        .mili
                    }
                    ms
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {scoreData.daily_puzzle_data.puzzle_info.map((puzzle, index) => (
                <tr
                  key={index}
                  className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-3 px-4 text-slate-200 text-sm">
                    {puzzle.name}
                  </td>
                  <td
                    className={`py-3 px-4 font-semibold text-sm ${
                      puzzle.status ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {puzzle.status ? "✅ Completed" : "❌ Failed"}
                  </td>
                  <td className="py-3 px-4 font-mono text-sm text-slate-300">
                    {puzzle.time?.hour}h {puzzle.time?.min}m {puzzle.time?.sec}s{" "}
                    {puzzle.time?.mili}ms
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Total Time */}
        <div
          className="bg-slate-800/60 border border-cyan-500/20 rounded-xl px-6 py-4 text-center mb-6
          shadow-[0_0_15px_rgba(0,255,255,0.08)]"
        >
          <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">
            Total Time
          </p>
          <span className="font-mono text-xl font-bold text-cyan-400">
            {totalHours}h {totalMinutes}m {totalSeconds}s {totalMilliseconds}ms
          </span>
        </div>

        {/* Button */}
        <div className="flex justify-center">
          <button
            onClick={onClose}
            className="px-10 py-3 rounded-xl font-bold
              bg-gradient-to-r from-purple-500 to-cyan-500
              hover:from-cyan-500 hover:to-purple-500
              hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]
              transition-all duration-300"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
