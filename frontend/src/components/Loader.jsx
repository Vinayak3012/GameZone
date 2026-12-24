export default function GameLoader() {
  return (
    <div className="game-loader" role="status" aria-live="polite">
      <img src="/logo.png" alt="GameZone" />
      <span className="loading-spinner" aria-hidden="true" />
      <p>Loading your game</p>
    </div>
  );
}
