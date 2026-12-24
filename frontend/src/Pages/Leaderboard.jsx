import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ArrowDown, Clock3, Medal, Trophy } from "lucide-react";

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

  const podiumData = (player, tab) => {
    if (tab === "daily") return `${player.score} pts`;
    if (tab === "overall-total-points") return `${player.total_points} pts`;
    if (tab === "overall-avg-time") return formatTime(player.avg_solve_time);
    return "";
  };

  const rank = (index) => {
    if (index === 0) return <Trophy size={17} color="#fbbf24" aria-label="1st" />;
    if (index === 1) return <Medal size={17} color="#cbd5e1" aria-label="2nd" />;
    if (index === 2) return <Medal size={17} color="#c08457" aria-label="3rd" />;
    return `#${index + 1}`;
  };

  const tabs = [
    { key: "daily", label: "Daily" },
    { key: "overall-total-points", label: "Total points" },
    { key: "overall-avg-time", label: "Average time" },
  ];

  const isCurrentPlayer = (player) =>
    Boolean(user?.displayName && player.username === user.displayName);

  return (
    <main className="page-shell">
      <header className="page-heading">
        <span className="eyebrow">
          <Trophy size={15} aria-hidden="true" />
          The standings
        </span>
        <h1>Leaderboard</h1>
        <p>See how your performance compares with other players.</p>
      </header>

      <div className="leader-tabs" role="tablist" aria-label="Leaderboard type">
        {tabs.map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            key={tab.key}
            onClick={() => handleLeaderBoardChange(tab.key)}
            className={`leader-tab${activeTab === tab.key ? " active" : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {leaderboard.length >= 3 && (
        <section className="podium" aria-label="Top three players">
          {leaderboard.slice(0, 3).map((player, index) => (
            <article className="podium-player" key={`${player.username}-${index}`}>
              <div className="podium-avatar">
                {player.username?.charAt(0)?.toUpperCase() || "?"}
              </div>
              <strong>{player.username}</strong>
              <span>{podiumData(player, activeTab)}</span>
            </article>
          ))}
        </section>
      )}

      <section className="panel leader-table-wrap">
        <table className="leader-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              {activeTab === "daily" && (
                <>
                  <th>Score</th>
                  <th><Clock3 size={13} aria-label="Time" /></th>
                </>
              )}
              {activeTab === "overall-total-points" && <th>Total points</th>}
              {activeTab === "overall-avg-time" && (
                <>
                  <th>Puzzles solved</th>
                  <th>Average time</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((player, index) => (
              <tr
                key={`${player.username}-${index}`}
                className={isCurrentPlayer(player) ? "current-player" : ""}
              >
                <td>{rank(index)}</td>
                <td>
                  <div className="player-cell">
                    <span className="player-avatar">
                      {player.username?.charAt(0)?.toUpperCase() || "?"}
                    </span>
                    {player.username}
                    {isCurrentPlayer(player) && (
                      <span className="you-label">You</span>
                    )}
                  </div>
                </td>
                {activeTab === "daily" && (
                  <>
                    <td>{player.score}</td>
                    <td>{formatTime(player.time_taken)}</td>
                  </>
                )}
                {activeTab === "overall-total-points" && (
                  <td>{player.total_points}</td>
                )}
                {activeTab === "overall-avg-time" && (
                  <>
                    <td>{player.puzzle_solve_count}</td>
                    <td>{formatTime(player.avg_solve_time)}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {page < pageMetaData.totalPages && (
          <div className="load-more">
            <button
              type="button"
              className="button-secondary"
              onClick={handleShowMoreData}
            >
              <ArrowDown size={16} aria-hidden="true" />
              Load more rankings
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
