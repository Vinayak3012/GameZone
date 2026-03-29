import { useMemo } from "react";

const CELL_SIZE = 12;
const CELL_GAP = 3;
const MONTH_GAP = 10;

// ✅ Local-time safe — no UTC shift
const toLocalDateStr = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

export default function Heatmap({ activity }) {
  const activityMap = useMemo(() => {
    const map = {};
    activity.forEach((item) => {
      const date = item.date.split("T")[0];
      map[date] = (map[date] || 0) + item.count;
    });
    return map;
  }, [activity]);

  const monthBlocks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const blocks = [];

    for (let m = 0; m <= 11; m++) {
      const refDate = new Date(today);
      refDate.setDate(1);
      refDate.setMonth(today.getMonth() - m);

      const year = refDate.getFullYear();
      const month = refDate.getMonth();

      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);

      const startSunday = new Date(firstDay);
      startSunday.setDate(firstDay.getDate() - firstDay.getDay());

      const endSaturday = new Date(lastDay);
      endSaturday.setDate(lastDay.getDate() + (6 - lastDay.getDay()));

      const weeks = [];
      const cursor = new Date(startSunday);

      while (cursor <= endSaturday) {
        const week = [];
        for (let d = 0; d < 7; d++) {
          const dateObj = new Date(cursor);
          const dateStr = toLocalDateStr(dateObj); // ✅ fixed
          const isCurrentMonth = dateObj.getMonth() === month;
          const isFuture = dateObj > today;

          week.push({
            dateStr,
            count: activityMap[dateStr] || 0,
            inMonth: isCurrentMonth,
            isFuture,
          });

          cursor.setDate(cursor.getDate() + 1);
        }
        weeks.push(week);
      }

      blocks.push({
        label: firstDay.toLocaleString("default", { month: "short" }),
        weeks,
      });
    }

    return blocks;
  }, [activityMap]);

  const getColor = (day) => {
    if (!day.inMonth || day.isFuture) return "transparent";
    if (day.count > 0) return "#22c55e";
    return "#1e293b";
  };

  const getBorder = (day) => {
    if (!day.inMonth || day.isFuture) return "none";
    return "1px solid #334155";
  };

  const blockWidth = (weeks) =>
    weeks.length * CELL_SIZE + (weeks.length - 1) * CELL_GAP;

  return (
    <div className="w-full ">
      <div
        style={{
          overflowX: "auto",
          overflowY: "visible",
          paddingBottom: "4px",
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
        className="[&::-webkit-scrollbar]:hidden"
      >
        <div
          style={{
            display: "flex",
            gap: `${MONTH_GAP}px`,
            alignItems: "flex-start",
          }}
        >
          {monthBlocks.map((block, bi) => {
            const w = blockWidth(block.weeks);
            return (
              <div
                key={bi}
                style={{ display: "flex", flexDirection: "column", gap: "4px" }}
              >
                <div style={{ display: "flex", gap: `${CELL_GAP}px` }}>
                  {block.weeks.map((week, wi) => (
                    <div
                      key={wi}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: `${CELL_GAP}px`,
                      }}
                    >
                      {week.map((day, di) => (
                        <div
                          key={di}
                          title={
                            day.inMonth && !day.isFuture
                              ? `${day.count} on ${day.dateStr}`
                              : undefined
                          }
                          style={{
                            width: `${CELL_SIZE}px`,
                            height: `${CELL_SIZE}px`,
                            backgroundColor: getColor(day),
                            border: getBorder(day),
                            borderRadius: "2px",
                            cursor:
                              day.inMonth && !day.isFuture
                                ? "pointer"
                                : "default",
                            flexShrink: 0,
                            transition: "transform 0.1s",
                          }}
                          onMouseEnter={(e) => {
                            if (day.inMonth && !day.isFuture)
                              e.currentTarget.style.transform = "scale(1.3)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                          }}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    width: `${w}px`,
                    textAlign: "center",
                    fontSize: "11px",
                    color: "#94a3b8",
                    userSelect: "none",
                    marginTop: "2px",
                  }}
                >
                  {block.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
