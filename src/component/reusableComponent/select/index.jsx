// Reusable select dropdown matching the 36px filter height and 13px text
// Props: label, value, onChange, options, placeholder, className
import { ChevronDown } from "lucide-react";

export default function Select({
  label,
  value = "",
  onChange,
  options = [],
  placeholder = "Select...",
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label ? (
        <label className="text-[13px] font-semibold text-heading">{label}</label>
      ) : null}
      <div className="relative flex items-center">
        <select
          value={value}
          onChange={onChange}
          className="h-9 w-full appearance-none rounded-md border border-line bg-surface pl-3 pr-8 text-[13px] text-heading outline-none focus:border-primary cursor-pointer"
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((opt) => {
            const optValue = typeof opt === "string" ? opt : opt.value;
            const optLabel = typeof opt === "string" ? opt : opt.label;
            return (
              <option key={optValue} value={optValue}>
                {optLabel}
              </option>
            );
          })}
        </select>
        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-2.5 text-muted"
        />
      </div>
    </div>
  );
}
