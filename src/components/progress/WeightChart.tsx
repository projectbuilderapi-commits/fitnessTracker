import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { week: "W1", weight: 84 },
  { week: "W2", weight: 82 },
  { week: "W3", weight: 80 },
  { week: "W4", weight: 78 },
];

const WeightChart = () => {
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
          Weight Progress
        </h3>

        <p
          className="
            text-xs
            text-slate-400
            mt-1
          "
        >
          Track your weight journey over time.
        </p>

      </div>

      {/* Chart */}

      <div className="h-44">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <LineChart data={data}>

            <XAxis
              dataKey="week"
              tick={{
                fill: "#94A3B8",
                fontSize: 10,
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "var(--card)",
                border:
                  "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px",
                color: "var(--text)",
                fontSize: "12px",
              }}
            />

            <Line
              type="monotone"
              dataKey="weight"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{
                fill: "#3B82F6",
                r: 4,
              }}
              activeDot={{
                r: 6,
              }}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

      {/* Summary */}

      <div className="mt-3">

        <p
          className="
            text-xs
            text-green-400
          "
        >
          ↓ 6kg Lost This Month
        </p>

      </div>

    </div>
  );
};

export default WeightChart;