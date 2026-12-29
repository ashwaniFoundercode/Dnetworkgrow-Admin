// Reusable custom select dropdown matching the 36px filter height and 13px text
// Props: label, value, onChange, options, placeholder, className, size
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";

export default function Select({
  label,
  value = "",
  onChange,
  options = [],
  placeholder = "Select...",
  className = "",
  size = "md",
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const normalizedOptions = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find(
    (opt) => String(opt.value) === String(value)
  );
  const displayLabel = selectedOption ? selectedOption.label : placeholder;
  const isPlaceholder = !selectedOption;

  function handleSelect(optValue) {
    setOpen(false);
    if (onChange) {
      onChange({ target: { value: optValue } });
    }
  }

  const heightClass = size === "sm" ? "h-8" : "h-9";

  return (
    <div ref={containerRef} className={`relative flex flex-col gap-1.5 ${className}`}>
      {label ? (
        <label className="text-[13px] font-semibold text-heading">{label}</label>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`${heightClass} w-full rounded-md border bg-surface pl-3 pr-8 text-left text-[13px] outline-none transition-colors cursor-pointer flex items-center ${
          open
            ? "border-primary ring-2 ring-primary/15"
            : "border-line hover:border-muted/60"
        } ${isPlaceholder ? "text-muted" : "text-heading"}`}
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown
          size={15}
          className={`pointer-events-none absolute right-2.5 text-muted transition-transform duration-200 ${
            open ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-0 top-full z-50 mt-1.5 w-full min-w-[140px] rounded-md border border-line bg-surface py-1 shadow-lg max-h-60 overflow-y-auto"
          >
            {placeholder ? (
              <button
                type="button"
                onClick={() => handleSelect("")}
                className={`w-full px-3 py-2 text-left text-[13px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  value === "" || value === undefined
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted hover:bg-page"
                }`}
              >
                <span className="truncate">{placeholder}</span>
                {value === "" || value === undefined ? (
                  <Check size={14} className="shrink-0 text-primary" />
                ) : null}
              </button>
            ) : null}

            {normalizedOptions.map((opt) => {
              const isSelected = String(opt.value) === String(value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full px-3 py-2 text-left text-[13px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-heading hover:bg-page"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected ? (
                    <Check size={14} className="shrink-0 text-primary" />
                  ) : null}
                </button>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
