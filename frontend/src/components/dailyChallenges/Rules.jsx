export default function Rules({ onStartPuzzle }) {
  return (
    <div
      className="min-h-screen flex justify-center 
    bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-10"
    >
      <div className="w-full max-w-6xl">
        {/* Title */}
        <h1
          className="text-4xl font-extrabold text-center mb-6
        bg-gradient-to-r from-cyan-400 to-purple-500 
        bg-clip-text text-transparent"
        >
           Daily Challenge
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          {/* LEFT SIDE */}
          <div className="space-y-5">
            {/* General Rules */}
            <div
              className="bg-slate-900/70 border border-purple-500/20
  rounded-2xl p-5 backdrop-blur-lg"
            >
              <h2 className="text-lg font-semibold text-cyan-400 mb-3">
                📌 General Rules
              </h2>

              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  ✔ Solve <b>5 puzzles</b> to complete
                </li>
                <li>⏱ Each puzzle has timer</li>
                <li>
                  🚫 Only <b>1 attempt per day</b>
                </li>
                <li>❌ Give up = failed puzzle</li>
                <li>⚠ Leaving = challenge ends</li>
              </ul>
            </div>

            {/* Leaderboard */}
            <div
              className="bg-slate-900/70 border border-yellow-500/20
  rounded-2xl p-5 backdrop-blur-lg"
            >
              <h2 className="text-lg font-semibold text-yellow-400 mb-3">
                🏆 Ranking
              </h2>

              <ul className="space-y-2 text-sm text-gray-300">
                <li>⚡ Based on total time</li>
                <li>🎯 Only full completion counts</li>
                <li>📊 Faster = higher rank</li>
              </ul>
            </div>

            {/* ⚠ WARNING (MOVED HERE) */}
            <div
              className="bg-red-500/10 border border-red-500/30 
  rounded-xl p-4 text-sm text-red-300"
            >
              ⚠ No retry. Make sure you’re ready before starting.
            </div>

            {/* 🚀 START BUTTON (MOVED HERE) */}
            <button
              onClick={onStartPuzzle}
              className="w-full py-3 text-lg font-bold rounded-xl
    bg-gradient-to-r from-purple-500 to-cyan-500
    hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.7)]
    transition-all duration-300"
            >
              🚀 Start Challenge
            </button>
          </div>

          {/* RIGHT SIDE - GAME RULES */}
          <div
            className="bg-slate-900/70 border border-cyan-500/20
          rounded-2xl p-6 backdrop-blur-lg"
          >
            <h2 className="text-lg font-semibold text-purple-400 mb-5">
              🎮 Puzzle Rules
            </h2>

            <div className="space-y-4 text-sm">
              <div className="bg-slate-800 p-4 rounded-xl">
                🧠 <b>Number Matrix</b>
                <p className="text-gray-400 mt-1">
                  Fill grid without repeating numbers in rows & columns.
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                🔍 <b>Pattern Matching</b>
                <p className="text-gray-400 mt-1">
                  Identify the correct pattern from given options.
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                ⚡ <b>Memory Flash</b>
                <p className="text-gray-400 mt-1">
                  Memorize grid quickly and recreate it after it disappears.
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                🃏 <b>Flip Card</b>
                <p className="text-gray-400 mt-1">
                  Match pairs by remembering card positions.
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                🎯 <b>Unique Number</b>
                <p className="text-gray-400 mt-1">
                  Find the number that appears only once.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
