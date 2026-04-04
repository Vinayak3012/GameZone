import leaderboard from "../../assets/leaderboard.webp";
import { useNavigate } from "react-router-dom";

export default function LeaderboardPromptModal({ setScreen }) {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      {/* Modal Card */}
      <div
        className="relative w-[90%] max-w-md
      bg-slate-900/80 backdrop-blur-xl
      border border-purple-500/30
      rounded-3xl
      p-8
      shadow-[0_0_40px_rgba(168,85,247,0.25)]
      text-center text-white"
      >
        {/* Soft Neon Border */}
        <div className="absolute inset-0 rounded-3xl border border-cyan-400/20 pointer-events-none"></div>

        {/* Image */}
        <div className="flex justify-center mb-6">
          <img
            src={leaderboard}
            alt="Leaderboard"
            className="w-28 h-28 object-contain drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]"
          />
        </div>

        {/* Message */}
        <h2 className="text-2xl font-bold mb-3 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
          Check Your Ranking!
        </h2>

        <p className="text-gray-300 mb-8 text-sm leading-relaxed">
          View your position on the leaderboard and see how you compare with
          other players.
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          {/* Continue */}
          <button
            onClick={() => {
              navigate("/leaderboard");
            }}
            className="flex-1 py-2.5 rounded-xl font-semibold
            bg-gradient-to-r from-yellow-400 to-orange-500
            text-black
            hover:scale-105
            hover:shadow-[0_0_20px_rgba(255,200,0,0.7)]
            transition-all duration-300"
          >
            View Ranking
          </button>

          {/* Close */}
          <button
            onClick={() => {
              setScreen("rules");
            }}
            className="flex-1 py-2.5 rounded-xl font-semibold
            bg-slate-800 border border-slate-600
            hover:bg-slate-700
            hover:shadow-[0_0_15px_rgba(0,255,255,0.4)]
            transition-all duration-300"
          >
            No Thanks
          </button>
        </div>
      </div>
    </div>
  );
}
