// Reusable page header with optional back arrow, title, and right-side actions
// Props: title, onBack, rightContent, className
import { ArrowLeft } from "lucide-react";

export default function PageHeader({
  title = "",
  onBack = null,
  rightContent = null,
  className = "",
}) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 ${className}`}
    >
      <div className="flex items-center gap-2.5">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="p-1.5 rounded-md text-heading hover:bg-surface/80 cursor-pointer"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>
        ) : null}
        <h1 className="text-[24px] font-bold text-heading leading-tight">
          {title}
        </h1>
      </div>
      {rightContent ? (
        <div className="flex items-center gap-2.5">{rightContent}</div>
      ) : null}
    </div>
  );
}
