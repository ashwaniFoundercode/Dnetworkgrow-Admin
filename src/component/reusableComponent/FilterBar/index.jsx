// Reusable filter bar row with 14px gap and Reset outline button on the right
// Props: children, onReset, resetLabel, className
import Button from "../Button";

export default function FilterBar({
  children,
  onReset,
  resetLabel = "Reset",
  className = "",
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3.5 mb-4 ${className}`}
    >
      {children}
      {onReset ? (
        <Button
          variant="outline"
          size="md"
          onClick={onReset}
          className="ml-auto shrink-0"
        >
          {resetLabel}
        </Button>
      ) : null}
    </div>
  );
}
