// Reusable area/line chart using Recharts
// Props: data, xKey, yKey, yTicks, yTickFormatter, height
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function LineChart({
  data = [],
  xKey = "label",
  yKey = "value",
  yTicks,
  yTickFormatter,
  height = 230,
}) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="primaryAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0047e1" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#0047e1" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e3e8f2" />
          <XAxis
            dataKey={xKey}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#5b6483", fontSize: 12 }}
          />
          <YAxis
            ticks={yTicks}
            tickFormatter={yTickFormatter}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#5b6483", fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid #e3e8f2",
              fontSize: "12px",
            }}
          />
          <Area
            type="monotone"
            dataKey={yKey}
            stroke="#0047e1"
            strokeWidth={2.5}
            fill="url(#primaryAreaFill)"
            dot={{ r: 4, fill: "#ffffff", stroke: "#0047e1", strokeWidth: 2 }}
            activeDot={{ r: 5, fill: "#0047e1" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
