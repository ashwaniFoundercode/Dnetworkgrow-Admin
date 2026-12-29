// Reusable grouped bar chart using Recharts
// Props: data, xKey, bars ([{ dataKey, name, color }]), yTicks, height
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function BarChart({
  data = [],
  xKey = "label",
  bars = [],
  yTicks,
  height = 210,
}) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart
          data={data}
          margin={{ top: 10, right: 8, left: -12, bottom: 0 }}
          barGap={4}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e3e8f2" />
          <XAxis
            dataKey={xKey}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#5b6483", fontSize: 12 }}
          />
          <YAxis
            ticks={yTicks}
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
          {bars.map((bar) => (
            <Bar
              key={bar.dataKey}
              dataKey={bar.dataKey}
              name={bar.name}
              fill={bar.color}
              radius={[3, 3, 0, 0]}
              barSize={14}
            />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}
