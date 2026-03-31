export default function GameLoader() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center
bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pointer-events-auto"
    >
      {/* Logo / Title */}
      <h1
        className="text-3xl font-extrabold mb-12
      bg-gradient-to-r from-cyan-400 to-purple-500
      bg-clip-text text-transparent animate-pulse"
      >
        🎮 GameZone
      </h1>

      {/* Loader */}
      <div className="relative flex items-center justify-center">
        {/* Outer Glow Ring */}
        <div
          className="absolute w-20 h-20 rounded-full
        border-4 border-purple-500/30
        animate-spin"
        ></div>

        {/* Inner Glow Ring */}
        <div
          className="absolute w-14 h-14 rounded-full
        border-4 border-cyan-400 border-t-transparent
        animate-spin [animation-duration:1s]"
        ></div>

        {/* Center Dot */}
        <div
          className="w-4 h-4 bg-cyan-400 rounded-full
        shadow-[0_0_15px_rgba(0,255,255,0.8)]"
        ></div>
      </div>

      {/* Text */}
      <p className="mt-10 text-gray-400 text-sm tracking-wide animate-pulse">
        Loading...
      </p>
    </div>
  );
}
