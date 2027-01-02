// Reusable text/number input with optional label, icon, prefix, and rightElement
// Props: label, required, icon, prefix, rightElement, value, onChange, placeholder, error, type, disabled, className
export default function Input({
  label,
  required = false,
  icon = null,
  prefix = null,
  rightElement = null,
  value = "",
  onChange,
  placeholder = "",
  error = "",
  type = "text",
  disabled = false,
  maxLength,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label ? (
        <label className="text-[13px] font-semibold text-heading">
          {label}
          {required ? <span className="text-danger ml-0.5">*</span> : null}
        </label>
      ) : null}
      <div
        className={`flex items-center h-10 rounded-md border bg-surface px-3 gap-2.5 transition-colors focus-within:border-primary ${error ? "border-danger" : "border-line"
          } ${disabled ? "bg-page/60 opacity-75" : ""}`}
      >
        {icon ? <span className="text-muted shrink-0 flex items-center">{icon}</span> : null}
        {prefix ? (
          <span className="text-[13px] font-medium text-heading border-r border-line pr-2.5 shrink-0">
            {prefix}
          </span>
        ) : null}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          className="w-full bg-transparent text-[13px] text-heading placeholder:text-muted/70 outline-none"
        />
        {rightElement ? <span className="shrink-0 flex items-center">{rightElement}</span> : null}
      </div>
      {error ? <p className="text-[12px] text-danger">{error}</p> : null}
    </div>
  );
}
