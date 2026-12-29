// Reusable radio button with label
// Props: checked, onChange, label, name, value, className
export default function Radio({
  checked = false,
  onChange,
  label = "",
  name = "",
  value = "",
  className = "",
}) {
  return (
    <label
      className={`inline-flex items-center gap-2 cursor-pointer select-none ${className}`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange && onChange(value)}
        className="sr-only"
      />
      <span
        className={`h-[18px] w-[18px] rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
          checked ? "border-primary" : "border-muted/40"
        }`}
      >
        {checked ? <span className="h-2.5 w-2.5 rounded-full bg-primary" /> : null}
      </span>
      {label ? <span className="text-[13px] text-heading">{label}</span> : null}
    </label>
  );
}
