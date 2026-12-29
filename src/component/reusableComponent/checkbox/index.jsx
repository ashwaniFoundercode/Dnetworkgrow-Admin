// Reusable checkbox supporting checked, unchecked, and indeterminate states
// Props: checked, indeterminate, onChange, label, className
import { Check, Minus } from "lucide-react";

export default function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  label = "",
  className = "",
}) {
  const isActive = checked || indeterminate;

  return (
    <label
      className={`inline-flex items-center gap-2.5 cursor-pointer select-none ${className}`}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={indeterminate ? "mixed" : checked}
        onClick={() => onChange && onChange(!checked)}
        className={`h-[18px] w-[18px] rounded-[4px] border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
          isActive
            ? "bg-primary border-primary text-white"
            : "bg-surface border-muted/40 hover:border-primary"
        }`}
      >
        {indeterminate ? (
          <Minus size={13} strokeWidth={3} />
        ) : checked ? (
          <Check size={13} strokeWidth={3} />
        ) : null}
      </button>
      {label ? <span className="text-[13px] text-heading">{label}</span> : null}
    </label>
  );
}
