export default function GameLoader() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center
      bg-slate-950 pointer-events-auto"
    >
      {/* Background glows */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px]"></div>

      {/* Logo */}
      <h1
        className="text-3xl font-black mb-12 relative z-10
        bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400
        bg-clip-text text-transparent animate-pulse tracking-widest"
      >
        🎮 GameZone
      </h1>

      {/* Loader rings */}
      <div className="relative flex items-center justify-center z-10">
        {/* Outer ring */}
        <div
          className="absolute w-24 h-24 rounded-full
          border-2 border-purple-500/20
          animate-spin [animation-duration:3s]"
        ></div>

        {/* Mid ring */}
        <div
          className="absolute w-18 h-18 rounded-full"
          style={{ width: "72px", height: "72px" }}
        >
          <div
            className="w-full h-full rounded-full
            border-2 border-purple-500/40 border-t-transparent border-r-transparent
            animate-spin [animation-duration:2s]"
          ></div>
        </div>

        {/* Inner spinner */}
        <div className="absolute w-12 h-12 rounded-full">
          <div
            className="w-full h-full rounded-full
            border-2 border-cyan-400 border-t-transparent
            animate-spin [animation-duration:0.8s]"
          ></div>
        </div>

        {/* Center dot */}
        <div
          className="w-3 h-3 bg-cyan-400 rounded-full
          shadow-[0_0_20px_rgba(0,255,255,1)]"
        ></div>
      </div>

      {/* Text */}
      <p className="mt-12 text-slate-500 text-xs tracking-widest uppercase animate-pulse z-10">
        Loading...
      </p>
    </div>
  );
}
