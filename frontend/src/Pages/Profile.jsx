import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Heatmap from "../components/Heatmap";

// import Heatmap from "../components/Heatmap"; // use later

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
              }), //postgres format date back to ISO format.. simpler way--> local (kolkata) date I changed when add daily score back to standard format... Problem: (daily score table) 03-04-2024 to (after fetching from db) 02-04-2024 20:30:00.000Z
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
        // console.error("Error fetching profile:", error);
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
    <div>
      <div className="min-h-screen text-white px-6 pt-28 max-w-7xl mx-auto pb-20">
        {/* Title */}
        <h1
          className="text-4xl font-extrabold mb-5
            bg-gradient-to-r from-cyan-400 to-purple-500 
            bg-clip-text text-transparent"
        >
          Profile
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ================= LEFT PANEL ================= */}
          <div
            className="bg-slate-900/70 backdrop-blur-lg 
            border border-purple-500/20 rounded-2xl p-6 
            shadow-[0_0_30px_rgba(168,85,247,0.15)]"
          >
            <h2 className="text-xl font-semibold mb-4 text-cyan-400">
              User Info
            </h2>

            <div className="space-y-3 text-sm">
              <p>
                <span className="text-gray-400">Username: </span>{" "}
                <span className="font-semibold">{profileData.username}</span>
              </p>

              <p>
                <span className="text-gray-400">User ID: </span>{" "}
                <span className="font-semibold">
                  {profileData.userId + 999}
                </span>
              </p>
              <p>
                <span className="text-gray-400">Total Active Days: </span>{" "}
                <span className="font-semibold">
                  {profileData.totalActiveDays}
                </span>
              </p>
              <p>
                <span className="text-gray-400">Current Streak:</span>{" "}
                <span className="font-semibold">
                  {profileData.currentStreak}
                </span>
              </p>

              <p>
                <span className="text-gray-400">Longest Streak:</span>{" "}
                <span className="font-semibold">
                  {profileData.longestStreak}
                </span>
              </p>
            </div>

            {/* Divider */}
            <div className="my-6 border-t border-gray-700"></div>

            <h3 className="text-lg font-semibold mb-4 text-purple-400">
              Game Stats
            </h3>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-slate-800 p-4 rounded-xl">
                <p className="text-gray-400 text-xs">Total Points</p>
                <p className="text-lg font-bold text-yellow-400">
                  {profileData.totalPoints}
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                <p className="text-gray-400 text-xs">Avg Time</p>
                <p className="text-lg font-bold text-cyan-400">
                  {formatTime(profileData.avgTime)}
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                <p className="text-gray-400 text-xs">Solved</p>
                <p className="text-lg font-bold text-green-400">
                  {profileData.puzzleSolvedCount}
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                <p className="text-gray-400 text-xs">Total Puzzles</p>
                <p className="text-lg font-bold text-purple-400">
                  {profileData.totalPuzzleCount}
                </p>
              </div>
            </div>
          </div>

          {/* ================= RIGHT PANEL ================= */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* -------- HEATMAP -------- */}

            <div
              className="bg-slate-900/70 backdrop-blur-lg 
            border border-cyan-500/20 rounded-2xl p-6 
            shadow-[0_0_30px_rgba(0,255,255,0.1)]
            min-w-0 overflow-auto no-scrollbar"
            >
              <h3 className="text-lg font-semibold mb-4 text-cyan-400">
                Daily Challenge Streak
              </h3>
              <Heatmap activity={profileData.activity} />
            </div>

            {/* -------- RECENT ACTIVITY -------- */}
            <div
              className="bg-slate-900/70 backdrop-blur-lg 
            border border-purple-500/20 rounded-2xl p-6 
            shadow-[0_0_30px_rgba(168,85,247,0.15)] no-scrollbar"
            >
              <h3 className="text-lg font-semibold mb-6 text-purple-400">
                Recent Activity
              </h3>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
                {profileData.lastPlayedPuzzleActivity.map((item, index) => (
                  <div
                    key={index}
                    className="bg-slate-800 rounded-xl p-4 
                border border-slate-700
                hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]
                transition-all duration-300"
                  >
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <p>
                        <span className="text-gray-400">Puzzle:</span>{" "}
                        {item.puzzleId}
                      </p>

                      <p>
                        <span className="text-gray-400">Score:</span>{" "}
                        <span className="text-yellow-400 font-semibold">
                          {item.score}
                        </span>
                      </p>

                      <p>
                        <span className="text-gray-400">Time:</span>{" "}
                        {formatTime(item.timeTaken)}
                      </p>

                      <p>
                        <span className="text-gray-400">Status:</span>{" "}
                        {item.isFullyCompleted ? (
                          <span className="text-green-400">Completed</span>
                        ) : (
                          <span className="text-red-400">Partial</span>
                        )}
                      </p>

                      <p className="col-span-2 text-gray-500 text-xs mt-1">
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
