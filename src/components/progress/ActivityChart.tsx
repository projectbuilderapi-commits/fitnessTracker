import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", workout: 30 },
  { day: "Tue", workout: 50 },
  { day: "Wed", workout: 40 },
  { day: "Thu", workout: 60 },
  { day: "Fri", workout: 45 },
];

const ActivityChart = () => {
  return (
    <div
      className="
        rounded-2xl
        p-4
      "
      style={{
        backgroundColor: "var(--card)",
        color: "var(--text)",
      }}
    >
      {/* Header */}

      <div className="mb-3">

        <h3
          className="
            text-sm
            font-semibold
          "
        >
          Weekly Activity
        </h3>

        <p
          className="
            text-xs
            text-slate-400
            mt-1
          "
        >
          Workout minutes completed.
        </p>

      </div>

      {/* Chart */}

      <div className="h-44">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={data}>

            <XAxis
              dataKey="day"
              tick={{
                fill: "#94A3B8",
                fontSize: 10,
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor:
                  "var(--card)",
                border:
                  "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px",
                color: "var(--text)",
                fontSize: "12px",
              }}
            />

            <Bar
              dataKey="workout"
              fill="#22C55E"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>

      </div>
    </div>
  );
};

export default ActivityChart;