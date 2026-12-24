import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Brain,
  Clock3,
  Eye,
  Flag,
  Grid3X3,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import NumberMatrixArt from "../../assets/NumberMatrix.webp";
import PatternMatchArt from "../../assets/ObjectP.webp";
import MemoryFlashArt from "../../assets/MemorizePattern.webp";

const generalRules = [
  { icon: Grid3X3, text: <>Solve <strong>5 puzzles</strong> to complete today’s challenge.</> },
  { icon: Clock3, text: "Each puzzle has its own live timer." },
  { icon: Target, text: <>You have <strong>one attempt</strong> per day.</> },
  { icon: Flag, text: "Giving up marks the current puzzle as failed." },
  { icon: AlertTriangle, text: "Leaving the page ends your active challenge." },
];

const rankingRules = [
  { icon: Zap, text: "Scores reflect speed and puzzle difficulty." },
  { icon: Award, text: "Completing the full challenge counts toward ranking." },
  { icon: Trophy, text: "Faster completion can improve your position." },
];

const puzzleRules = [
  {
    icon: Grid3X3,
    title: "Number Matrix",
    desc: "Fill the grid without repeating numbers across rows and columns.",
  },
  {
    icon: Target,
    title: "Pattern Match",
    desc: "Identify the sequence and complete its visual pattern.",
  },
  {
    icon: Brain,
    title: "Memory Flash",
    desc: "Memorize the color grid, then recreate it when it disappears.",
  },
  {
    icon: Eye,
    title: "Flip Cards",
    desc: "Remember card positions and find all matching pairs.",
  },
  {
    icon: Target,
    title: "Unique Number",
    desc: "Find the number that appears only once.",
  },
];

const featuredGames = [
  { title: "Number Matrix", category: "Logic", image: NumberMatrixArt },
  { title: "Pattern Match", category: "Visual", image: PatternMatchArt },
  { title: "Memory Flash", category: "Memory", image: MemoryFlashArt },
];

export default function Rules({ onStartPuzzle }) {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">
            <Zap size={15} aria-hidden="true" />
            GameZone · Daily
          </span>
          <h1>Your daily test of focus.</h1>
          <p>
            Five puzzles. One attempt. Take on today’s challenge and see how
            your skills stack up.
          </p>
          <br></br>
          <Link className="button-secondary" to="/games">
            Explore all games <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="hero-side">
          <div className="hero-side-label">
            <Clock3 size={16} aria-hidden="true" />
            Today’s challenge
          </div>
          <strong>5 puzzles</strong>
          <span>Play through every round to submit your score.</span>
        </div>
      </section>

      <section className="featured-games">
        <div className="section-title">
          <div>
            <h2>Featured games</h2>
            <p>Quick picks from the GameZone library</p>
          </div>
          <Link className="featured-link" to="/games">
            Browse library <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="featured-grid">
          {featuredGames.map((game) => (
            <Link className="featured-card" to="/games" key={game.title}>
              <img src={game.image} alt="" />
              <span>
                <strong>{game.title}</strong>
                <small>{game.category}</small>
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <div className="page-heading">
        <span className="eyebrow">Before you begin</span>
        <h1>Challenge briefing</h1>
        <p>Review the rules, then start whenever you’re ready.</p>
      </div>

      <div className="challenge-layout">
        <div className="challenge-column">
          <section className="panel challenge-card">
            <h2>
              <Zap size={17} color="var(--cyan)" aria-hidden="true" />
              General rules
            </h2>
            <ul className="challenge-list">
              {generalRules.map(({ icon: Icon, text }, index) => (
                <li key={index}>
                  <Icon size={16} color="var(--muted)" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel challenge-card">
            <h2>
              <Trophy size={17} color="var(--accent)" aria-hidden="true" />
              How ranking works
            </h2>
            <ul className="challenge-list">
              {rankingRules.map(({ icon: Icon, text }, index) => (
                <li key={index}>
                  <Icon size={16} color="var(--muted)" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="challenge-warning">
            <AlertTriangle size={17} aria-hidden="true" />
            <span>No retry is available today. Start when you’re ready.</span>
          </div>

          <button
            type="button"
            className="button-primary"
            onClick={onStartPuzzle}
          >
            Start daily challenge <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <section className="panel challenge-card">
          <h2>
            <Brain size={17} color="var(--cyan)" aria-hidden="true" />
            Puzzle types
          </h2>
          <div className="challenge-column">
            {puzzleRules.map(({ icon: Icon, title, desc }) => (
              <article className="puzzle-rule" key={title}>
                <strong className="flex items-center gap-2">
                  <Icon size={15} color="var(--accent)" aria-hidden="true" />
                  {title}
                </strong>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
