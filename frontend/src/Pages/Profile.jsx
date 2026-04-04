import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Heatmap from "../components/Heatmap";

export default function Profile({ user, setGameLoading, setErrorMessage }) {
  const [profileData, setProfileData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setErrorMessage("Please Login To Forward");
      return navigate("/login");
    }

    async function getProfile() {
      try {
        setGameLoading(true);
        const token = await user.getIdToken();

        let res = await axios.get(
          "https://project-u1ch6.vercel.app/api/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (res.data.status === "success") {
          let activity = res.data.profile.userPlayedPuzzleActivity.map((el) => {
            return {
              date: new Date(el.play_date).toLocaleDateString("en-CA", {
                timeZone: "Asia/Kolkata",
              }),
              count: 1,
            };
          });

          let lastPlayedPuzzleActivity =
            res.data.profile.userPlayedPuzzleActivity.map((el) => {
              return {
                puzzleId: el.puzzle_id,
                date: new Date(el.play_date).toLocaleDateString("en-CA", {
                  timeZone: "Asia/Kolkata",
                }),
                timeTaken: el.time_taken,
                score: el.score,
                isFullyCompleted: el.is_fully_completed,
              };
            });

          res.data.profile.activity = activity;
          res.data.profile.lastPlayedPuzzleActivity = lastPlayedPuzzleActivity;
          setProfileData(res.data.profile);
        }
        if (res.data.status === "failure") {
          setErrorMessage(res.data.message);
          navigate("/");
        }
      } catch (error) {
        setErrorMessage("Error fetching profile. Try again later.");
      } finally {
        setGameLoading(false);
      }
    }

    getProfile();
  }, [user]);

  function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const milli = ms % 1000;

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    let result = "";

    if (hours > 0) result += `${hours}h `;
    if (minutes > 0) result += `${minutes}m `;
    if (seconds > 0 || result === "") result += `${seconds}s `;

    result += `${milli}ms`;

    return result.trim();
  }

  if (!profileData) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/8 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 min-h-screen text-white px-6 pt-28 max-w-7xl mx-auto pb-20">
        {/* Title */}
        <div className="mb-8">
          <h1
            className="text-4xl font-black
            bg-gradient-to-r from-cyan-400 to-purple-500
            bg-clip-text text-transparent"
          >
            👤 Profile
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Your gaming statistics & activity
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ================= LEFT PANEL ================= */}
          <div
            className="bg-slate-900/70 backdrop-blur-lg
            border border-purple-500/20 rounded-2xl p-6
            shadow-[0_0_30px_rgba(168,85,247,0.1)]"
          >
            {/* Avatar placeholder */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
              <div
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500
                flex items-center justify-center text-2xl font-black shadow-[0_0_20px_rgba(139,92,246,0.4)]"
              >
                {profileData.username?.[0]?.toUpperCase() || "?"}
              </div>
              <div>
                <p className="font-bold text-white">{profileData.username}</p>
                <p className="text-xs text-slate-500">
                  ID: #{profileData.userId + 999}
                </p>
              </div>
            </div>

            <h2 className="text-sm font-bold mb-4 text-cyan-400 uppercase tracking-widest">
              User Info
            </h2>

            <div className="space-y-3 text-sm mb-6">
              {[
                {
                  label: "Total Active Days",
                  value: profileData.totalActiveDays,
                  icon: "📅",
                },
                {
                  label: "Current Streak",
                  value: `${profileData.currentStreak} 🔥`,
                  icon: "⚡",
                },
                {
                  label: "Longest Streak",
                  value: profileData.longestStreak,
                  icon: "🏅",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-slate-800/50 rounded-xl px-4 py-3"
                >
                  <span className="text-slate-400 text-xs">
                    {item.icon} {item.label}
                  </span>
                  <span className="font-bold text-white text-sm">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="my-5 border-t border-slate-800"></div>

            <h3 className="text-sm font-bold mb-4 text-purple-400 uppercase tracking-widest">
              Game Stats
            </h3>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div
                className="bg-slate-800/60 border border-yellow-500/20 p-4 rounded-xl text-center
                hover:border-yellow-400/40 transition-all"
              >
                <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-1">
                  Total Points
                </p>
                <p className="text-xl font-black text-yellow-400">
                  {profileData.totalPoints}
                </p>
              </div>

              <div
                className="bg-slate-800/60 border border-cyan-500/20 p-4 rounded-xl text-center
                hover:border-cyan-400/40 transition-all"
              >
                <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-1">
                  Avg Time
                </p>
                <p className="text-sm font-bold text-cyan-400 leading-tight mt-1">
                  {formatTime(profileData.avgTime)}
                </p>
              </div>

              <div
                className="bg-slate-800/60 border border-green-500/20 p-4 rounded-xl text-center
                hover:border-green-400/40 transition-all"
              >
                <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-1">
                  Solved
                </p>
                <p className="text-xl font-black text-green-400">
                  {profileData.puzzleSolvedCount}
                </p>
              </div>

              <div
                className="bg-slate-800/60 border border-purple-500/20 p-4 rounded-xl text-center
                hover:border-purple-400/40 transition-all"
              >
                <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-1">
                  Total Puzzles
                </p>
                <p className="text-xl font-black text-purple-400">
                  {profileData.totalPuzzleCount}
                </p>
              </div>
            </div>
          </div>

          {/* ================= RIGHT PANEL ================= */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* -------- HEATMAP -------- */}
            <div
              className="bg-slate-900/70 backdrop-blur-lg
              border border-cyan-500/20 rounded-2xl p-6
              shadow-[0_0_25px_rgba(0,255,255,0.08)]
              min-w-0 overflow-auto no-scrollbar"
            >
              <h3 className="text-sm font-bold mb-5 text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <span>🔥</span> Daily Challenge Streak
              </h3>
              <Heatmap activity={profileData.activity} />
            </div>

            {/* -------- RECENT ACTIVITY -------- */}
            <div
              className="bg-slate-900/70 backdrop-blur-lg
              border border-purple-500/20 rounded-2xl p-6
              shadow-[0_0_25px_rgba(168,85,247,0.1)] no-scrollbar flex-1"
            >
              <h3 className="text-sm font-bold mb-5 text-purple-400 uppercase tracking-widest flex items-center gap-2">
                <span>📊</span> Recent Activity
              </h3>

              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1 no-scrollbar">
                {profileData.lastPlayedPuzzleActivity.map((item, index) => (
                  <div
                    key={index}
                    className="bg-slate-800/60 rounded-xl p-4
                      border border-slate-700/50
                      hover:border-purple-500/40
                      hover:shadow-[0_0_15px_rgba(139,92,246,0.2)]
                      hover:scale-[1.01]
                      transition-all duration-300"
                  >
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 text-xs">
                          🧩 Puzzle
                        </span>
                        <span className="text-slate-300 text-xs font-mono truncate">
                          {item.puzzleId}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 text-xs">Score</span>
                        <span className="text-yellow-400 font-bold text-sm">
                          {item.score}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 text-xs">⏱</span>
                        <span className="text-slate-300 text-xs font-mono">
                          {formatTime(item.timeTaken)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 text-xs">Status</span>
                        {item.isFullyCompleted ? (
                          <span className="text-green-400 text-xs font-semibold">
                            ✅ Completed
                          </span>
                        ) : (
                          <span className="text-red-400 text-xs font-semibold">
                            ❌ Partial
                          </span>
                        )}
                      </div>

                      <p className="col-span-2 text-slate-600 text-[10px] mt-1 font-mono">
                        {new Date(item.date)
                          .toUTCString()
                          .split(" ")
                          .slice(0, 4)
                          .join(" ")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
