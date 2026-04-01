export default function Message({ message, setMessage }) {
  setTimeout(() => {
    setMessage("");
  }, 4000);
  return (
    <div className="fixed top-20 left-150 z-[300]">
      <div className="min-w-[280px] max-w-md bg-white border border-gray-200 shadow-lg rounded-xl px-4 py-3 flex items-start gap-3">
        {/* Icon */}
        <div className="mt-1 text-blue-600">✔</div>

        {/* Message */}
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-800">{message}</p>
        </div>

        {/* Close */}
        <button
          onClick={() => setMessage("")}
          className="text-gray-400 hover:text-gray-700 text-sm"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
