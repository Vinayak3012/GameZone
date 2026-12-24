import { useEffect } from "react";
import { Check, X } from "lucide-react";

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
    ? "bg-green-500/10 border-green-500/25 shadow-[0_0_20px_rgba(34,197,94,0.15)]"
    : "bg-red-500/10 border-red-500/25 shadow-[0_0_20px_rgba(239,68,68,0.15)]";

  const text = isSuccess ? "text-green-300" : "text-red-300";
  const iconBg = isSuccess
    ? "bg-green-500/20 text-green-400"
    : "bg-red-500/20 text-red-400";
  const Icon = isSuccess ? Check : X;

  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[9999] animate-slideIn">
      <div
        className={`min-w-[280px] max-w-sm
        backdrop-blur-xl border rounded-2xl px-4 py-3.5
        flex items-start gap-3 ${bg}`}
      >
        {/* Icon */}
        <div
          className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold ${iconBg}`}
        >
          <Icon size={15} aria-hidden="true" />
        </div>

        {/* Message */}
        <div className="flex-1 pt-0.5">
          <p className={`text-sm font-medium leading-snug ${text}`}>
            {message}
          </p>
        </div>

        {/* Close */}
        <button
          onClick={() => setMessage("")}
          aria-label="Dismiss message"
          className="text-slate-500 hover:text-white text-sm flex-shrink-0 pt-0.5 transition-colors"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
