import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ options }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="w-full h-[calc(100vh-90vh)] bg-slate-900/80 backdrop-blur-md border-b border-cyan-500/20 shadow-lg fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div
          onClick={() => navigate("/games")}
          className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent cursor-pointer"
        >
          GameZone
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {/* Extra Button (Example: Dashboard) */}
          <button
            onClick={() => navigate("/")}
            className="px-5 py-2 rounded-lg bg-slate-800 border border-purple-500/40 hover:shadow-[0_0_12px_rgba(168,85,247,0.6)] transition-all duration-300"
          >
            Daily Challenge
          </button>
          
          <button
            onClick={() => navigate("/games")}
            className="px-5 py-2 rounded-lg bg-slate-800 border border-purple-500/40 hover:shadow-[0_0_12px_rgba(168,85,247,0.6)] transition-all duration-300"
          >
            Games
          </button>
          {options.user && (
            <>
              <button
                onClick={() => navigate("/leaderboard")}
                className="px-5 py-2 rounded-lg bg-slate-800 border border-purple-500/40 hover:shadow-[0_0_12px_rgba(168,85,247,0.6)] transition-all duration-300"
              >
                Leaderboard
              </button>

              <button
                onClick={() => navigate("/profile")}
                className="px-5 py-2 rounded-lg bg-slate-800 border border-purple-500/40 hover:shadow-[0_0_12px_rgba(168,85,247,0.6)] transition-all duration-300"
              >
                Profile
              </button>
            </>
          )}
          {!options.user ? (
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 hover:shadow-[0_0_18px_rgba(139,92,246,0.7)] transition-all duration-300"
            >
              Login
            </button>
          ) : (
            <button
              onClick={options.handleLogout}
              className="px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-red-500 to-pink-600 hover:scale-105 hover:shadow-[0_0_18px_rgba(255,0,80,0.6)] transition-all duration-300"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-cyan-400 text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-cyan-500/20 px-6 py-4 space-y-3">
          {options.user && (
            <>
              <button
                onClick={() => navigate("/leaderboard")}
                className="w-full px-5 py-2 rounded-lg bg-slate-800 border border-purple-500/40"
              >
                Leaderboard
              </button>

              <button
                onClick={() => navigate("/profile")}
                className="w-full px-5 py-2 rounded-lg bg-slate-800 border border-purple-500/40"
              >
                Profile
              </button>
            </>
          )}

          {!options.user ? (
            <button
              onClick={() => navigate("/login")}
              className="w-full px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-cyan-500 to-purple-600"
            >
              Login
            </button>
          ) : (
            <button
              onClick={options.handleLogout}
              className="w-full px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-red-500 to-pink-600"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
