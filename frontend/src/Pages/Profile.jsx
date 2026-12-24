import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flame,
  Medal,
  Puzzle,
  Trophy,
  UserRound,
} from "lucide-react";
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

  if (!profileData) {
    return (
      <main className="page-shell">
        <p className="text-slate-400">Loading profile…</p>
      </main>
    );
  }

  const stats = [
    { label: "Total points", value: profileData.totalPoints, icon: Trophy },
    { label: "Average time", value: formatTime(profileData.avgTime), icon: Clock3 },
    { label: "Puzzles solved", value: profileData.puzzleSolvedCount, icon: CheckCircle2 },
    { label: "Total puzzles", value: profileData.totalPuzzleCount, icon: Puzzle },
  ];

  return (
    <main className="page-shell">
      <header className="page-heading">
        <span className="eyebrow">
          <UserRound size={15} aria-hidden="true" />
          Player profile
        </span>
        <h1>Your stats and activity.</h1>
        <p>A snapshot of your progress and recent challenges.</p>
      </header>

      <div className="profile-layout">
        <section className="panel profile-panel">
          <div className="profile-person">
            <span className="nav-avatar">
              {profileData.username?.[0]?.toUpperCase() || "?"}
            </span>
            <div>
              <h2>{profileData.username}</h2>
              <p>Player ID: #{profileData.userId + 999}</p>
            </div>
          </div>

          <h3 className="profile-section-title">Activity stats</h3>
          <div className="profile-facts">
            <div className="profile-fact">
              <span className="flex items-center gap-2">
                <CalendarDays size={15} aria-hidden="true" />
                Active days
              </span>
              <strong>{profileData.totalActiveDays}</strong>
            </div>
            <div className="profile-fact">
              <span className="flex items-center gap-2">
                <Flame size={15} aria-hidden="true" />
                Current streak
              </span>
              <strong>{profileData.currentStreak}</strong>
            </div>
            <div className="profile-fact">
              <span className="flex items-center gap-2">
                <Medal size={15} aria-hidden="true" />
                Longest streak
              </span>
              <strong>{profileData.longestStreak}</strong>
            </div>
          </div>

          <h3 className="profile-section-title">Game stats</h3>
          <div className="profile-stats">
            {stats.map(({ label, value, icon: Icon }) => (
              <div className="profile-stat" key={label}>
                <span className="flex items-center gap-1.5">
                  <Icon size={13} aria-hidden="true" />
                  {label}
                </span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>

        <div className="challenge-column">
          <section className="panel profile-panel">
            <h2 className="section-title profile-section-title">
              <Flame size={16} aria-hidden="true" />
              Daily challenge activity
            </h2>
            <div className="heatmap-wrap">
              <Heatmap activity={profileData.activity} />
            </div>
          </section>

          <section className="panel profile-panel">
            <div className="section-title">
              <div>
                <h2>Recent activity</h2>
                <p>Your latest recorded challenges</p>
              </div>
            </div>

            <div className="activity-list">
              {profileData.lastPlayedPuzzleActivity.map((item, index) => (
                <article className="activity-item" key={`${item.puzzleId}-${item.date}-${index}`}>
                  <div className="activity-item-top">
                    <strong className="flex items-center gap-2">
                      <Puzzle size={14} color="var(--cyan)" aria-hidden="true" />
                      {item.puzzleId}
                    </strong>
                    <strong>{item.score} pts</strong>
                  </div>
                  <div className="activity-item-top mt-2">
                    <span className="flex items-center gap-1.5">
                      <Clock3 size={13} aria-hidden="true" />
                      {formatTime(item.timeTaken)}
                    </span>
                    <span>{item.isFullyCompleted ? "Completed" : "Partial"}</span>
                  </div>
                  <p>
                    {new Date(item.date)
                      .toUTCString()
                      .split(" ")
                      .slice(0, 4)
                      .join(" ")}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
