// Reusable textarea with optional label and required star
// Props: label, required, value, onChange, placeholder, rows, error, className
export default function Textarea({
  label,
  required = false,
  value = "",
  onChange,
  placeholder = "",
  rows = 4,
  error = "",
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
      <textarea
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-md border bg-surface p-3 text-[13px] text-heading placeholder:text-muted/70 outline-none focus:border-primary resize-y ${
          error ? "border-danger" : "border-line"
        }`}
      />
      {error ? <p className="text-[12px] text-danger">{error}</p> : null}
    </div>
  );
}
