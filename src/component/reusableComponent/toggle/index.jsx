// Reusable pill toggle switch
// Props: checked, onChange, label, className
export default function Toggle({
  checked = false,
  onChange,
  label = "",
  className = "",
}) {
  return (
    <label
      className={`inline-flex items-center gap-2.5 cursor-pointer select-none ${className}`}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange && onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer shrink-0 ${
          checked ? "bg-primary" : "bg-neutral-bg"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
      {label ? (
        <span className="text-[13px] font-medium text-heading">{label}</span>
      ) : null}
    </label>
  );
}
