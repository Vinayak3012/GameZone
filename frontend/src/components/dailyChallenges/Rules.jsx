export default function Rules({ onStartPuzzle }) {
  return (
    <div
      className="min-h-screen flex justify-center
      bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-10 relative overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-500/8 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-5xl px-4">
        {/* Title */}
        <div className="text-center mb-10">
          <h1
            className="text-5xl font-black mb-2
            bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400
            bg-clip-text text-transparent"
          >
            ⚡ Daily Challenge
          </h1>
          <p className="text-slate-500 text-sm tracking-widest uppercase">
            Solve 5 puzzles · One attempt · Today only
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* LEFT SIDE */}
          <div className="space-y-4">
            {/* General Rules */}
            <div
              className="bg-slate-900/70 backdrop-blur-lg border border-purple-500/20
              rounded-2xl p-5 shadow-[0_0_20px_rgba(139,92,246,0.1)]"
            >
              <h2 className="text-sm font-bold text-cyan-400 mb-4 uppercase tracking-widest flex items-center gap-2">
                <span>📌</span> General Rules
              </h2>

              <ul className="space-y-2.5 text-sm text-slate-300">
                {[
                  {
                    icon: "✔",
                    text: (
                      <>
                        Solve <b className="text-white">5 puzzles</b> to
                        complete
                      </>
                    ),
                  },
                  { icon: "⏱", text: "Each puzzle has a live timer" },
                  {
                    icon: "🚫",
                    text: (
                      <>
                        <b className="text-white">1 attempt</b> per day only
                      </>
                    ),
                  },
                  { icon: "❌", text: "Give up = puzzle marked failed" },
                  { icon: "⚠", text: "Leaving page ends the challenge" },
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 bg-slate-800/40 rounded-xl px-3 py-2.5"
                  >
                    <span className="text-base flex-shrink-0">{item.icon}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Leaderboard */}
            <div
              className="bg-slate-900/70 backdrop-blur-lg border border-yellow-500/20
              rounded-2xl p-5 shadow-[0_0_15px_rgba(234,179,8,0.08)]"
            >
              <h2 className="text-sm font-bold text-yellow-400 mb-4 uppercase tracking-widest flex items-center gap-2">
                <span>🏆</span> Ranking
              </h2>
              <ul className="space-y-2 text-sm text-slate-300">
                {[
                  { icon: "⚡", text: "Score based on speed & difficulty" },
                  { icon: "🎯", text: "Only full completion counts" },
                  { icon: "📊", text: "Faster completion = higher rank" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span>{item.icon}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Warning */}
            <div
              className="bg-red-500/8 border border-red-500/25
              rounded-xl p-4 text-sm text-red-300 flex items-start gap-3"
            >
              <span className="text-base flex-shrink-0">⚠️</span>
              <span>No retry. Make sure you're ready before starting.</span>
            </div>

            {/* START BUTTON */}
            <button
              onClick={onStartPuzzle}
              className="w-full py-4 text-base font-black rounded-xl
                bg-gradient-to-r from-purple-500 to-cyan-500
                hover:from-cyan-500 hover:to-purple-500
                hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(139,92,246,0.7)]
                transition-all duration-300 tracking-wide"
            >
              🚀 Start Challenge
            </button>
          </div>

          {/* RIGHT SIDE - GAME RULES */}
          <div
            className="bg-slate-900/70 backdrop-blur-lg border border-cyan-500/20
            rounded-2xl p-5 shadow-[0_0_15px_rgba(0,255,255,0.07)]"
          >
            <h2 className="text-sm font-bold text-purple-400 mb-5 uppercase tracking-widest flex items-center gap-2">
              <span>🎮</span> Puzzle Rules
            </h2>

            <div className="space-y-3 text-sm">
              {[
                {
                  icon: "🧠",
                  title: "Number Matrix",
                  desc: "Fill grid without repeating numbers in rows & columns.",
                  color: "border-cyan-500/20 hover:border-cyan-400/40",
                },
                {
                  icon: "🔍",
                  title: "Pattern Matching",
                  desc: "Identify the correct pattern from given options.",
                  color: "border-purple-500/20 hover:border-purple-400/40",
                },
                {
                  icon: "⚡",
                  title: "Memory Flash",
                  desc: "Memorize grid quickly and recreate after it disappears.",
                  color: "border-yellow-500/20 hover:border-yellow-400/40",
                },
                {
                  icon: "🃏",
                  title: "Flip Card",
                  desc: "Match pairs by remembering card positions.",
                  color: "border-pink-500/20 hover:border-pink-400/40",
                },
                {
                  icon: "🎯",
                  title: "Unique Number",
                  desc: "Find the number that appears only once.",
                  color: "border-green-500/20 hover:border-green-400/40",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`bg-slate-800/50 border ${item.color} p-4 rounded-xl transition-all duration-300`}
                >
                  <p className="font-bold text-white mb-1">
                    {item.icon} {item.title}
                  </p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
