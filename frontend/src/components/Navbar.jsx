import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ options }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-slate-950/90 backdrop-blur-xl border-b border-purple-500/20 shadow-[0_0_30px_rgba(139,92,246,0.1)] fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <div
          onClick={() => navigate("/games")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <span className="text-2xl">🎮</span>
          <span className="text-2xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent group-hover:from-purple-400 group-hover:to-cyan-400 transition-all duration-500">
            GameZone
          </span>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-300
              bg-slate-800/60 border border-purple-500/20
              hover:border-purple-400/60 hover:text-white hover:bg-slate-800
              hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]
              transition-all duration-300"
          >
            ⚡ Daily Challenge
          </button>

          <button
            onClick={() => navigate("/games")}
            className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-300
              bg-slate-800/60 border border-purple-500/20
              hover:border-cyan-400/60 hover:text-white hover:bg-slate-800
              hover:shadow-[0_0_15px_rgba(0,255,255,0.3)]
              transition-all duration-300"
          >
            🕹️ Games
          </button>

          {options.user && (
            <>
              <button
                onClick={() => navigate("/leaderboard")}
                className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-300
                  bg-slate-800/60 border border-purple-500/20
                  hover:border-yellow-400/60 hover:text-white hover:bg-slate-800
                  hover:shadow-[0_0_15px_rgba(234,179,8,0.4)]
                  transition-all duration-300"
              >
                🏆 Leaderboard
              </button>

              <button
                onClick={() => navigate("/profile")}
                className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-300
                  bg-slate-800/60 border border-purple-500/20
                  hover:border-cyan-400/60 hover:text-white hover:bg-slate-800
                  hover:shadow-[0_0_15px_rgba(0,255,255,0.3)]
                  transition-all duration-300"
              >
                👤 Profile
              </button>
            </>
          )}

          {!options.user ? (
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-2 rounded-xl text-sm font-bold
                bg-gradient-to-r from-cyan-500 to-purple-600
                hover:from-purple-500 hover:to-cyan-500
                hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.7)]
                transition-all duration-300"
            >
              Login
            </button>
          ) : (
            <button
              onClick={options.handleLogout}
              className="px-6 py-2 rounded-xl text-sm font-bold
                bg-gradient-to-r from-red-500 to-pink-600
                hover:scale-105 hover:shadow-[0_0_18px_rgba(255,0,80,0.6)]
                transition-all duration-300"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-10 h-10 flex items-center justify-center rounded-xl
              bg-slate-800 border border-purple-500/30
              text-cyan-400 text-xl
              hover:border-cyan-400/50 hover:shadow-[0_0_12px_rgba(0,255,255,0.4)]
              transition-all duration-300"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-purple-500/20 px-6 py-4 space-y-3">
          <button
            onClick={() => {
              navigate("/");
              setMenuOpen(false);
            }}
            className="w-full px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300
              bg-slate-800/60 border border-purple-500/20
              hover:border-purple-400/50 transition-all"
          >
            ⚡ Daily Challenge
          </button>

          <button
            onClick={() => {
              navigate("/games");
              setMenuOpen(false);
            }}
            className="w-full px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300
              bg-slate-800/60 border border-purple-500/20
              hover:border-cyan-400/50 transition-all"
          >
            🕹️ Games
          </button>

          {options.user && (
            <>
              <button
                onClick={() => {
                  navigate("/leaderboard");
                  setMenuOpen(false);
                }}
                className="w-full px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300
                  bg-slate-800/60 border border-purple-500/20
                  hover:border-yellow-400/50 transition-all"
              >
                🏆 Leaderboard
              </button>

              <button
                onClick={() => {
                  navigate("/profile");
                  setMenuOpen(false);
                }}
                className="w-full px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300
                  bg-slate-800/60 border border-purple-500/20
                  hover:border-cyan-400/50 transition-all"
              >
                👤 Profile
              </button>
            </>
          )}

          {!options.user ? (
            <button
              onClick={() => {
                navigate("/login");
                setMenuOpen(false);
              }}
              className="w-full px-6 py-2.5 rounded-xl font-bold
                bg-gradient-to-r from-cyan-500 to-purple-600
                hover:shadow-[0_0_18px_rgba(139,92,246,0.6)]
                transition-all duration-300"
            >
              Login
            </button>
          ) : (
            <button
              onClick={options.handleLogout}
              className="w-full px-6 py-2.5 rounded-xl font-bold
                bg-gradient-to-r from-red-500 to-pink-600
                transition-all duration-300"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
