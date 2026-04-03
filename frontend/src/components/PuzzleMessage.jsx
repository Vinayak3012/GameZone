import { useEffect } from "react";

export default function PuzzleMessage({
  message,
  setMessage,
  status = "success",
}) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  //  Dynamic styles
  const isSuccess = status === "success";

  const bg = isSuccess
    ? "bg-green-500/10 border-green-500/30"
    : "bg-red-500/10 border-red-500/30";

  const text = isSuccess ? "text-green-300" : "text-red-300";

  const icon = isSuccess ? "✔" : "✖";

  return (
    <div className="fixed top-30 right-150 z-[9999] animate-slideIn">
      <div
        className={`min-w-[300px] max-w-md 
        backdrop-blur-lg border rounded-xl px-4 py-3 
        flex items-start gap-3 shadow-lg ${bg}`}
      >
        {/* Icon */}
        <div className={`mt-1 font-bold ${text}`}>{icon}</div>

        {/* Message */}
        <div className="flex-1">
          <p className={`text-sm font-medium ${text}`}>{message}</p>
        </div>

        {/* Close */}
        <button
          onClick={() => setMessage("")}
          className="text-gray-400 hover:text-white text-sm"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
