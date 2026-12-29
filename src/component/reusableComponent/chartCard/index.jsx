// Reusable chart container card with title and optional legend
// Props: title, legend, children, className
export default function ChartCard({
  title = "",
  legend = null,
  children,
  className = "",
}) {
  return (
    <div
      className={`bg-surface rounded-[10px] p-4 shadow-[0_2px_10px_rgba(11,16,51,0.04)] border border-line/60 flex flex-col ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="text-[16px] font-bold text-heading">{title}</h3>
      </div>
      <div className="flex-1 min-h-[220px]">{children}</div>
      {legend ? <div className="mt-3">{legend}</div> : null}
    </div>
  );
}
