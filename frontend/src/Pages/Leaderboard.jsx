import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Leaderboard({ user, setGameLoading, setErrorMessage }) {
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
          `https://project-u1ch6.vercel.app/api/leaderboards/${activeTab}?page=${page}&limit=5`,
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
        }
      } catch (err) {
        setErrorMessage("Failed to load leaderboard");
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

  const rankStyle = (index) => {
    if (index === 0)
      return "bg-yellow-500/10 border-l-2 border-yellow-400 text-yellow-300";
    if (index === 1)
      return "bg-slate-400/10 border-l-2 border-slate-400 text-slate-200";
    if (index === 2)
      return "bg-orange-500/10 border-l-2 border-orange-400 text-orange-300";
    return "hover:bg-slate-800/60 border-l-2 border-transparent text-slate-300";
  };

  const rankIcon = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `#${index + 1}`;
  };

  const renderRows = () => {
    if (activeTab === "daily") {
      return leaderboard.map((player, index) => (
        <tr
          key={index}
          className={`border-b border-slate-800 transition-all ${rankStyle(index)}`}
        >
          <td className="py-3.5 px-4 font-bold text-sm">{rankIcon(index)}</td>
          <td className="px-2 text-sm font-medium">{player.username}</td>
          <td className="px-2 text-sm font-mono text-purple-400">
            {player.score}
          </td>
          <td className="px-2 text-sm font-mono text-cyan-400">
            {formatTime(player.time_taken)}
          </td>
        </tr>
      ));
    }

    if (activeTab === "overall-total-points") {
      return leaderboard.map((player, index) => (
        <tr
          key={index}
          className={`border-b border-slate-800 transition-all ${rankStyle(index)}`}
        >
          <td className="py-3.5 px-4 font-bold text-sm">{rankIcon(index)}</td>
          <td className="px-2 text-sm font-medium">{player.username}</td>
          <td className="px-2 text-sm font-mono text-purple-400">
            {player.total_points}
          </td>
        </tr>
      ));
    }

    if (activeTab === "overall-avg-time") {
      return leaderboard.map((player, index) => (
        <tr
          key={index}
          className={`border-b border-slate-800 transition-all ${rankStyle(index)}`}
        >
          <td className="py-3.5 px-4 font-bold text-sm">{rankIcon(index)}</td>
          <td className="px-2 text-sm font-medium">{player.username}</td>
          <td className="px-2 text-sm font-mono text-green-400">
            {player.puzzle_solve_count}
          </td>
          <td className="px-2 text-sm font-mono text-cyan-400">
            {formatTime(player.avg_solve_time)}
          </td>
        </tr>
      ));
    }
  };

  const podiumData = (player, tab) => {
    if (tab === "daily") return `${player.score} pts`;
    if (tab === "overall-total-points") return `${player.total_points} pts`;
    if (tab === "overall-avg-time") return formatTime(player.avg_solve_time);
    return "";
  };

  return (
    <div className="min-h-screen text-white px-5 pt-24 pb-16 relative bg-slate-950 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-24 left-10 w-72 h-72 bg-purple-600/15 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Title */}
      <div className="text-center mt-4 mb-10">
        <h1
          className="text-5xl font-black tracking-tight
          bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-500
          bg-clip-text text-transparent mb-2"
        >
          🏆 Global Leaderboard
        </h1>
        <p className="text-slate-500 text-sm tracking-widest uppercase">
          Top Competitors Worldwide
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-3 mb-10 flex-wrap">
        {[
          { key: "daily", label: "⚡ Daily" },
          { key: "overall-total-points", label: "💰 Total Points" },
          { key: "overall-avg-time", label: "⏱ Avg Time" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleLeaderBoardChange(tab.key)}
            className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300
              ${
                activeTab === tab.key
                  ? "bg-gradient-to-r from-purple-500 to-cyan-500 scale-105 shadow-[0_0_25px_rgba(139,92,246,0.6)] text-white"
                  : "bg-slate-800/70 border border-slate-700 text-slate-400 hover:border-purple-500/40 hover:text-white hover:scale-105"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Podium */}
      {leaderboard.length >= 3 && (
        <div className="flex justify-center items-end gap-6 md:gap-10 mb-12">
          {/* 2nd */}
          <div className="flex flex-col items-center group">
            <div className="text-3xl mb-2">🥈</div>
            <div
              className="bg-slate-900/80 border border-slate-500/50
              rounded-2xl p-5 w-36 md:w-44 text-center
              shadow-[0_0_20px_rgba(200,200,200,0.15)]
              group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(200,200,200,0.3)]
              transition-all duration-300"
            >
              <p className="font-bold text-base text-slate-200 truncate">
                {leaderboard[1].username}
              </p>
              <p className="text-slate-400 text-xs mt-1">
                {podiumData(leaderboard[1], activeTab)}
              </p>
            </div>
          </div>

          {/* 1st */}
          <div className="flex flex-col items-center group">
            <div className="text-5xl mb-3 drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]">
              👑
            </div>
            <div
              className="bg-gradient-to-br from-yellow-400/15 to-orange-500/15
              border border-yellow-400/60 rounded-2xl p-6 w-44 md:w-56 text-center
              shadow-[0_0_40px_rgba(255,215,0,0.5)]
              scale-110 group-hover:scale-[1.15]
              transition-all duration-300"
            >
              <p className="font-black text-xl text-yellow-300 truncate">
                {leaderboard[0].username}
              </p>
              <p className="text-yellow-400 text-sm mt-1 font-semibold">
                {podiumData(leaderboard[0], activeTab)}
              </p>
            </div>
          </div>

          {/* 3rd */}
          <div className="flex flex-col items-center group">
            <div className="text-3xl mb-2">🥉</div>
            <div
              className="bg-slate-900/80 border border-orange-400/40
              rounded-2xl p-5 w-36 md:w-44 text-center
              shadow-[0_0_20px_rgba(255,140,0,0.2)]
              group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(255,140,0,0.4)]
              transition-all duration-300"
            >
              <p className="font-bold text-base text-orange-200 truncate">
                {leaderboard[2].username}
              </p>
              <p className="text-slate-400 text-xs mt-1">
                {podiumData(leaderboard[2], activeTab)}
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="text-center mt-2 text-xs tracking-widest text-slate-500 uppercase mb-4">
        Displaying the{" "}
        <span className="text-yellow-400 font-semibold">Top 10</span>{" "}
        competitors
      </p>

      {/* Leaderboard Table */}
      <div
        className="max-w-3xl mx-auto mb-10
        bg-slate-900/60 backdrop-blur-xl
        border border-purple-500/20
        rounded-2xl
        shadow-[0_0_50px_rgba(168,85,247,0.15)]
        overflow-hidden"
      >
        <table className="w-full text-center">
          <thead className="bg-slate-800/80 border-b border-slate-700">
            <tr className="text-slate-400 text-xs uppercase tracking-widest">
              <th className="py-4 px-4">Rank</th>
              <th className="px-2">Player</th>

              {activeTab === "daily" && (
                <>
                  <th className="px-2">Score</th>
                  <th className="px-2">Time</th>
                </>
              )}

              {activeTab === "overall-total-points" && (
                <th className="px-2">Total Points</th>
              )}

              {activeTab === "overall-avg-time" && (
                <>
                  <th className="px-2">Puzzles Solved</th>
                  <th className="px-2">Avg Time</th>
                </>
              )}
            </tr>
          </thead>

          <tbody className="text-sm divide-y divide-slate-800/50">
            {renderRows()}
          </tbody>
        </table>

        {page < pageMetaData.totalPages && (
          <div className="p-4 border-t border-slate-800">
            <button
              onClick={handleShowMoreData}
              className="w-full py-2.5 rounded-xl font-semibold text-sm
                bg-gradient-to-r from-purple-500/20 to-cyan-500/20
                border border-purple-500/30
                text-purple-300
                hover:from-purple-500 hover:to-cyan-500
                hover:text-white
                hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]
                transition-all duration-300"
            >
              ⬇ Load More Rankings
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
