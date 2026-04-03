import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Leaderboard({
  setMessage,
  user,
  setGameLoading,
  setErrorMessage,
}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("daily");
  const [page, setPage] = useState(1);
  const [leaderboard, setLeaderboard] = useState([]);
  const [pageMetaData, setPageMetaData] = useState({});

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

  useEffect(() => {
    if (!user) {
      setErrorMessage("Please login to view the leaderboard");
      navigate("/login");
      return;
    }

    async function fetchData() {
      setGameLoading(true);
      try {
        const token = await user.getIdToken();

        const res = await axios.get(
          `http://localhost:5555/api/leaderboards/${activeTab}?page=${page}&limit=5`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (res.data.status === "success") {
          const response = res.data.leaderboard;
          const metaData = {
            page: response.page,
            limit: response.limit,
            totalPages: response.totalPages,
            totalRecords: response.totalRecords,
          };
          if (page > 1) {
            setLeaderboard((prev) => [...prev, ...response.data]);
          } else {
            setLeaderboard(response.data);
          }
          setPageMetaData(metaData);
          // console.log("Fetched leaderboard data:", metaData);
        }
      } catch (err) {
        setErrorMessage("Failed to load leaderboard");
        // console.error(err);
      } finally {
        setGameLoading(false);
      }
    }

    fetchData();
  }, [activeTab, page]);

  const handleLeaderBoardChange = (key) => {
    setPage(1);
    setActiveTab(key);
  };

  const handleShowMoreData = () => {
    if (page < pageMetaData.totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const renderRows = () => {
    if (activeTab === "daily") {
      return leaderboard.map((player, index) => (
        <tr
          key={index}
          className={`border-b border-gray-800 transition-all
    ${
      index === 0
        ? "bg-yellow-500/10 text-yellow-300"
        : index === 1
          ? "bg-gray-400/10 text-gray-200"
          : index === 2
            ? "bg-orange-500/10 text-orange-300"
            : "hover:bg-slate-800"
    }`}
        >
          <td className="py-3">{index + 1}</td>
          <td>{player.username}</td>
          <td>{player.score}</td>
          <td>{formatTime(player.time_taken)}</td>
        </tr>
      ));
    }

    if (activeTab === "overall-total-points") {
      return leaderboard.map((player, index) => (
        <tr
          key={index}
          className={`border-b border-gray-800 transition-all
    ${
      index === 0
        ? "bg-yellow-500/10 text-yellow-300"
        : index === 1
          ? "bg-gray-400/10 text-gray-200"
          : index === 2
            ? "bg-orange-500/10 text-orange-300"
            : "hover:bg-slate-800"
    }`}
        >
          <td className="py-3">{index + 1}</td>
          <td>{player.username}</td>
          <td>{player.total_points}</td>
        </tr>
      ));
    }

    if (activeTab === "overall-avg-time") {
      return leaderboard.map((player, index) => (
        <tr
          key={index}
          className={`border-b border-gray-800 transition-all
    ${
      index === 0
        ? "bg-yellow-500/10 text-yellow-300"
        : index === 1
          ? "bg-gray-400/10 text-gray-200"
          : index === 2
            ? "bg-orange-500/10 text-orange-300"
            : "hover:bg-slate-800"
    }`}
        >
          <td className="py-3">{index + 1}</td>
          <td>{player.username}</td>
          <td>{player.puzzle_solve_count}</td>
          <td>{formatTime(player.avg_solve_time)}</td>
        </tr>
      ));
    }
  };
  return (
    <div className="min-h-screen text-white px-5 pt-20 relative">
      {/* Background glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      {/* Title */}
      <h1
        className="text-5xl font-black text-center mt-5 mb-12 tracking-wide
  bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-500 
  bg-clip-text text-transparent"
      >
        🏆 Global Leaderboard
      </h1>

      {/* Tabs */}
      <div className="flex justify-center gap-5 mb-14">
        {[
          { key: "daily", label: "⚡ Daily" },
          { key: "overall-total-points", label: "💰 Total Points" },
          { key: "overall-avg-time", label: "⏱ Avg Time" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleLeaderBoardChange(tab.key)}
            className={`px-7 py-3 rounded-xl font-semibold text-sm transition-all duration-300
        ${
          activeTab === tab.key
            ? "bg-gradient-to-r from-purple-500 to-cyan-500 scale-105 shadow-[0_0_25px_rgba(139,92,246,0.7)]"
            : "bg-slate-800 hover:bg-slate-700 hover:scale-105"
        }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Podium */}
      {activeTab === "overall-avg-time" && leaderboard.length >= 3 && (
        <div className="flex justify-center items-end gap-10 mb-16">
          {/* 2nd */}
          <div className="flex flex-col items-center group">
            <div className="text-4xl mb-2">🥈</div>
            <div
              className="bg-slate-900/80 border border-gray-500
                rounded-2xl p-6 w-44 text-center
                shadow-[0_0_20px_rgba(200,200,200,0.3)]
                group-hover:scale-105 transition"
            >
              <p className="font-bold text-lg">{leaderboard[1].username}</p>
              <p className="text-gray-400 text-sm">
                {formatTime(leaderboard[1].avg_solve_time)}
              </p>
            </div>
          </div>

          {/* 1st */}
          <div className="flex flex-col items-center group">
            <div className="text-5xl mb-3">👑</div>
            <div
              className="bg-gradient-to-br from-yellow-400/20 to-orange-500/20
              border border-yellow-400 rounded-2xl p-8 w-56 text-center
              shadow-[0_0_35px_rgba(255,215,0,0.8)]
              scale-110 group-hover:scale-115 transition"
            >
              <p className="font-extrabold text-xl">
                {leaderboard[0].username}
              </p>
              <p className="text-yellow-300 text-lg">
                {formatTime(leaderboard[0].avg_solve_time)}
              </p>
            </div>
          </div>

          {/* 3rd */}
          <div className="flex flex-col items-center group">
            <div className="text-4xl mb-2">🥉</div>
            <div
              className="bg-slate-900/80 border border-orange-400
                rounded-2xl p-6 w-44 text-center
                shadow-[0_0_20px_rgba(255,140,0,0.4)]
                group-hover:scale-105 transition"
            >
              <p className="font-bold text-lg">{leaderboard[2].username}</p>
              <p className="text-gray-400 text-sm">
                {formatTime(leaderboard[2].avg_solve_time)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Podium */}
      {activeTab === "overall-total-points" && leaderboard.length >= 3 && (
        <div className="flex justify-center items-end gap-10 mb-16">
          {/* 2nd */}
          <div className="flex flex-col items-center group">
            <div className="text-4xl mb-2">🥈</div>
            <div
              className="bg-slate-900/80 border border-gray-500
                rounded-2xl p-6 w-44 text-center
                shadow-[0_0_20px_rgba(200,200,200,0.3)]
                group-hover:scale-105 transition"
            >
              <p className="font-bold text-lg">{leaderboard[1].username}</p>
              <p className="text-gray-400 text-sm">
                {leaderboard[1].total_points} pts
              </p>
            </div>
          </div>

          {/* 1st */}
          <div className="flex flex-col items-center group">
            <div className="text-5xl mb-3">👑</div>
            <div
              className="bg-gradient-to-br from-yellow-400/20 to-orange-500/20
              border border-yellow-400 rounded-2xl p-8 w-56 text-center
              shadow-[0_0_35px_rgba(255,215,0,0.8)]
              scale-110 group-hover:scale-115 transition"
            >
              <p className="font-extrabold text-xl">
                {leaderboard[0].username}
              </p>
              <p className="text-yellow-300 text-lg">
                {leaderboard[0].total_points} pts
              </p>
            </div>
          </div>

          {/* 3rd */}
          <div className="flex flex-col items-center group">
            <div className="text-4xl mb-2">🥉</div>
            <div
              className="bg-slate-900/80 border border-orange-400
                rounded-2xl p-6 w-44 text-center
                shadow-[0_0_20px_rgba(255,140,0,0.4)]
                group-hover:scale-105 transition"
            >
              <p className="font-bold text-lg">{leaderboard[2].username}</p>
              <p className="text-gray-400 text-sm">
                {leaderboard[2].total_points} pts
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "daily" && leaderboard.length >= 3 && (
        <div className="flex justify-center items-end gap-10 mb-16">
          {/* 2nd */}
          <div className="flex flex-col items-center group">
            <div className="text-4xl mb-2">🥈</div>
            <div
              className="bg-slate-900/80 border border-gray-500
                rounded-2xl p-6 w-44 text-center
                shadow-[0_0_20px_rgba(200,200,200,0.3)]
                group-hover:scale-105 transition"
            >
              <p className="font-bold text-lg">{leaderboard[1].username}</p>
              <p className="text-gray-400 text-sm">
                {leaderboard[1].score} pts
              </p>
            </div>
          </div>

          {/* 1st */}
          <div className="flex flex-col items-center group">
            <div className="text-5xl mb-3">👑</div>
            <div
              className="bg-gradient-to-br from-yellow-400/20 to-orange-500/20
              border border-yellow-400 rounded-2xl p-8 w-56 text-center
              shadow-[0_0_35px_rgba(255,215,0,0.8)]
              scale-110 group-hover:scale-115 transition"
            >
              <p className="font-extrabold text-xl">
                {leaderboard[0].username}
              </p>
              <p className="text-yellow-300 text-lg">
                {leaderboard[0].score} pts
              </p>
            </div>
          </div>

          {/* 3rd */}
          <div className="flex flex-col items-center group">
            <div className="text-4xl mb-2">🥉</div>
            <div
              className="bg-slate-900/80 border border-orange-400
                rounded-2xl p-6 w-44 text-center
                shadow-[0_0_20px_rgba(255,140,0,0.4)]
                group-hover:scale-105 transition"
            >
              <p className="font-bold text-lg">{leaderboard[2].username}</p>
              <p className="text-gray-400 text-sm">
                {leaderboard[2].score} pts
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="text-center mt-2 text-sm tracking-wide text-gray-400 mb-2">
        Displaying the{" "}
        <span className="text-yellow-400 font-semibold">Top 10</span>{" "}
        competitors on the leaderboard
      </p>

      {/* Leaderboard Table */}
      <div
        className="max-w-5xl mx-auto mb-10
            bg-slate-900/60 backdrop-blur-xl
            border border-purple-500/30
            rounded-3xl
            shadow-[0_0_50px_rgba(168,85,247,0.2)]
            p-8"
      >
        <table className="w-full text-center">
          <thead className="border-b border-gray-700 text-gray-400">
            <tr>
              <th className="py-4">Rank</th>
              <th>Player</th>

              {activeTab === "daily" && (
                <>
                  <th>Score</th>
                  <th>Time</th>
                </>
              )}

              {activeTab === "overall-total-points" && <th>Total Points</th>}

              {activeTab === "overall-avg-time" && (
                <>
                  <th>Puzzles Solved</th>
                  <th>Average Time</th>
                </>
              )}
            </tr>
          </thead>

          <tbody className="text-sm">{renderRows()}</tbody>
        </table>
        {page < pageMetaData.totalPages && (
          <button
            onClick={handleShowMoreData}
            className="mt-8 mx-auto block px-4 py-2 rounded-xl font-300
            bg-gradient-to-r from-purple-500 to-cyan-500
            hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.7)]
            transition-all duration-300"
          >
            ⬇ Load More Rankings
          </button>
        )}
      </div>
    </div>
  );
}
