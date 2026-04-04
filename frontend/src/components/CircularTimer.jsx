export default function CircularTimer({ timeLeft, total = 8 }) {
  const radius = 40;
  const stroke = 6;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;

  const progress = timeLeft / total;
  const strokeDashoffset = circumference * (1 - progress);

  // 🎮 Dynamic color
  let color = "#22c55e"; // green
  if (timeLeft <= 5) color = "#eab308"; // yellow
  if (timeLeft <= 3) color = "#ef4444"; // red

  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2}>
        {/* Background circle */}
        <circle
          stroke="#1e293b"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        {/* Progress circle */}
        <circle
          stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          style={{
            transition: "stroke-dashoffset 1s linear, stroke 0.3s",
          }}
        />
      </svg>

      {/* Center Text */}
      <div className="absolute text-lg font-bold text-white">{timeLeft}</div>
    </div>
  );
}
