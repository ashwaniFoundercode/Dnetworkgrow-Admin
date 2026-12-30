// Reusable white panel card with optional title and right-side header action
// Props: title, headerRight, children, className
export default function Card({
  title = "",
  headerRight = null,
  children,
  className = "",
}) {
  return (
    <div
      className={`bg-surface rounded-[10px] p-4 shadow-[0_2px_10px_rgba(11,16,51,0.04)] border border-line/60 ${className}`}
    >
      {title || headerRight ? (
        // <div className={`flex items-center justify-between gap-3 mb-3.5 ${className} `}>
        <div className={`flex sm:flex-row flex-col items-center justify-between gap-3 mb-3.5 ${className} `}>
          {title ? (
            <h2 className="text-[20px] font-bold text-heading leading-tight">
              {title}
            </h2>
          ) : (
            <span />
          )}
          {headerRight}
        </div>
      ) : null}
      {children}
    </div>
  );
}
