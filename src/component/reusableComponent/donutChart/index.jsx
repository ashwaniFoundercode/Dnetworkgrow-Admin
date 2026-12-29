// Reusable donut chart with centered total label using Recharts
// Props: data ([{ name, value, color }]), centerText, height
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export default function DonutChart({
  data = [],
  centerText = "",
  height = 210,
}) {
  return (
    <div className="relative w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={84}
            paddingAngle={2}
            stroke="none"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid #e3e8f2",
              fontSize: "12px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      {centerText ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="text-[22px] font-bold text-heading">
            {centerText}
          </span>
        </div>
      ) : null}
    </div>
  );
}
