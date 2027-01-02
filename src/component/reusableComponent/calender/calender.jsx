// Reusable date / date-range picker built from scratch using JavaScript Date
// Props: mode ("single" | "range"), value, onChange, placeholder, className
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { dropdownVariants } from "../pageTransition/motionVariants";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function formatShortDate(date) {
  if (!date) return "";
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  return `${day} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function isSameDay(a, b) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function toMidnight(date) {
  if (!date) return null;
  const d = new Date(date);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function parseRangeString(str) {
  if (typeof str !== "string" || !str.includes("-")) return { start: null, end: null };
  const parts = str.split("-").map((s) => s.trim());
  if (parts.length !== 2) return { start: null, end: null };
  const end = new Date(parts[1]);
  if (Number.isNaN(end.getTime())) return { start: null, end: null };
  const startWithYear = parts[0].match(/\d{4}/) ? parts[0] : `${parts[0]} ${end.getFullYear()}`;
  const start = new Date(startWithYear);
  if (Number.isNaN(start.getTime())) return { start: null, end: null };
  return { start: toMidnight(start), end: toMidnight(end) };
}

export default function Calender({
  mode = "single",
  value = null,
  onChange,
  placeholder = "Select date",
  className = "",
  disablePast = true,
}) {
  const [open, setOpen] = useState(false);
  const [openPicker, setOpenPicker] = useState(null);
  const [viewDate, setViewDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [hoverDate, setHoverDate] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  function handleDayClick(day) {
    if (!day || !onChange) return;
    if (mode === "single") {
      onChange(day);
      setOpen(false);
      return;
    }
    const start = value?.start ? new Date(value.start) : null;
    const end = value?.end ? new Date(value.end) : null;
    if (!start || (start && end)) {
      onChange({ start: day, end: null });
    } else if (day < start) {
      onChange({ start: day, end: start });
      setOpen(false);
    } else {
      onChange({ start, end: day });
      setOpen(false);
    }
  }

  let displayText = placeholder;
  if (typeof value === "string" && value) {
    displayText = value;
  } else if (mode === "single" && value instanceof Date) {
    displayText = formatShortDate(value);
  } else if (mode === "range" && value?.start) {
    displayText = value.end
      ? `${formatShortDate(value.start).slice(0, 6)} - ${formatShortDate(value.end)}`
      : formatShortDate(value.start);
  }

  const parsedRange = typeof value === "string" ? parseRangeString(value) : null;
  const rangeStart =
    mode === "range"
      ? toMidnight(value?.start) || parsedRange?.start || null
      : null;
  const rangeEnd =
    mode === "range"
      ? toMidnight(value?.end) || parsedRange?.end || null
      : null;
  const effectiveEnd = rangeEnd || (rangeStart && hoverDate && hoverDate > rangeStart ? hoverDate : null);

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="h-9 w-full min-w-[155px] rounded-md border border-line bg-surface px-3 flex items-center justify-between gap-2 text-[13px] text-heading hover:border-primary/60 cursor-pointer"
      >
        <span className="flex items-center gap-2 truncate">
          <Calendar size={15} className="text-heading shrink-0" />
          <span className="truncate">{displayText}</span>
        </span>
        <ChevronDown size={14} className="text-muted shrink-0" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] w-[284px] max-w-[calc(100vw-24px)] rounded-[14px] border border-line bg-surface p-3.5 shadow-[0_18px_40px_-10px_rgba(0,35,122,0.28),0_4px_12px_rgba(11,16,51,0.08)]"
          >
            <div className="flex items-center justify-between mb-3 rounded-[10px] bg-gradient-to-r from-primary-dark to-primary px-2.5 py-2 text-white shadow-sm">
              <button
                type="button"
                onClick={() => setViewDate(new Date(year, month - 1, 1))}
                className="p-1 rounded-md hover:bg-white/15 text-white transition-colors cursor-pointer"
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="relative flex items-center gap-1.5">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPicker((prev) => (prev === "month" ? null : "month"))
                    }
                    className="flex items-center gap-1 rounded-md bg-white/15 hover:bg-white/25 px-2 py-0.5 text-[13px] font-bold text-white cursor-pointer transition-colors"
                  >
                    <span>{MONTHS[month]}</span>
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-150 ${
                        openPicker === "month" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openPicker === "month" ? (
                    <div className="absolute left-0 top-full mt-1.5 z-50 w-24 rounded-md border border-line bg-surface py-1 shadow-lg max-h-48 overflow-y-auto">
                      {MONTHS.map((m, idx) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            setViewDate(new Date(year, idx, 1));
                            setOpenPicker(null);
                          }}
                          className={`w-full px-2.5 py-1.5 text-left text-[12.5px] transition-colors cursor-pointer ${
                            idx === month
                              ? "bg-primary/10 text-primary font-semibold"
                              : "text-heading hover:bg-page"
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPicker((prev) => (prev === "year" ? null : "year"))
                    }
                    className="flex items-center gap-1 rounded-md bg-white/15 hover:bg-white/25 px-2 py-0.5 text-[13px] font-bold text-white cursor-pointer transition-colors"
                  >
                    <span>{year}</span>
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-150 ${
                        openPicker === "year" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openPicker === "year" ? (
                    <div className="absolute right-0 top-full mt-1.5 z-50 w-20 rounded-md border border-line bg-surface py-1 shadow-lg max-h-48 overflow-y-auto">
                      {Array.from(
                        { length: 21 },
                        (_, i) => new Date().getFullYear() - 10 + i
                      ).map((y) => (
                        <button
                          key={y}
                          type="button"
                          onClick={() => {
                            setViewDate(new Date(y, month, 1));
                            setOpenPicker(null);
                          }}
                          className={`w-full px-2.5 py-1.5 text-left text-[12.5px] transition-colors cursor-pointer ${
                            y === year
                              ? "bg-primary/10 text-primary font-semibold"
                              : "text-heading hover:bg-page"
                          }`}
                        >
                          {y}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewDate(new Date(year, month + 1, 1))}
                className="p-1 rounded-md hover:bg-white/15 text-white transition-colors cursor-pointer"
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
              {WEEKDAYS.map((day) => (
                <span key={day} className="text-[11px] font-bold text-muted py-1 uppercase">
                  {day}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {cells.map((day, idx) => {
                if (!day) return <span key={`empty-${idx}`} />;
                const today = toMidnight(new Date());
                const isPast = disablePast && day < today;
                const isSelected =
                  (mode === "single" && value instanceof Date && isSameDay(day, value)) ||
                  isSameDay(day, rangeStart) ||
                  isSameDay(day, rangeEnd);
                const inRange =
                  rangeStart && effectiveEnd && day > rangeStart && day < effectiveEnd;

                return (
                  <motion.button
                    key={day.toISOString()}
                    type="button"
                    disabled={isPast}
                    whileHover={isPast ? undefined : { scale: 1.08 }}
                    whileTap={isPast ? undefined : { scale: 0.92 }}
                    onMouseEnter={() => {
                      if (!isPast && mode === "range" && rangeStart && !rangeEnd) {
                        setHoverDate(day);
                      }
                    }}
                    onClick={() => !isPast && handleDayClick(day)}
                    className={`h-8 w-8 mx-auto rounded-lg text-[12px] font-medium flex items-center justify-center transition-colors ${
                      isPast
                        ? "text-muted/35 cursor-not-allowed"
                        : isSelected
                        ? "bg-primary text-white font-bold shadow-[0_4px_10px_rgba(0,71,225,0.4)] cursor-pointer"
                        : inRange
                        ? "bg-primary-light text-primary font-semibold cursor-pointer"
                        : "text-heading hover:bg-page hover:shadow-xs cursor-pointer"
                    }`}
                  >
                    {day.getDate()}
                  </motion.button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-line">
              <button
                type="button"
                onClick={() => {
                  if (onChange) onChange(null);
                  setOpen(false);
                }}
                className="px-2.5 py-1 rounded-md text-[12px] font-semibold text-muted hover:text-heading hover:bg-page transition-colors cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  const today = new Date();
                  setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
                  if (onChange) {
                    onChange(mode === "single" ? today : { start: today, end: today });
                  }
                  setOpen(false);
                }}
                className="px-3 py-1 rounded-md bg-primary-light/60 text-[12px] font-semibold text-primary hover:bg-primary-light transition-colors cursor-pointer"
              >
                Today
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
