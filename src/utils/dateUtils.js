export const DEFAULT_MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const DEFAULT_MONTH_SHORT = DEFAULT_MONTH_NAMES.map((month) => month.slice(0, 3));
export const DEFAULT_WEEKDAY_NAMES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
export const DEFAULT_WEEKDAY_NAMES_MON = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export const stripTime = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const toDateInputValue = (date) =>
  date
    ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
        date.getDate()
      ).padStart(2, "0")}`
    : "";

export const parseDate = (value) => {
  if (value === null || value === undefined || value === "") return null;

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : stripTime(value);
  }

  if (typeof value === "string") {
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
    if (dateOnly) {
      const [, year, month, day] = dateOnly;
      const parsed = new Date(Number(year), Number(month) - 1, Number(day));
      if (
        parsed.getFullYear() !== Number(year) ||
        parsed.getMonth() !== Number(month) - 1 ||
        parsed.getDate() !== Number(day)
      ) {
        return null;
      }
      return parsed;
    }
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : stripTime(parsed);
};

export const parseDateRange = (value) => {
  if (!value) return { from: null, to: null };

  if (typeof value === "string") {
    const [from, to] = value.split(" - ", 2);
    return { from: parseDate(from), to: parseDate(to) };
  }

  return {
    from: parseDate(value.from),
    to: parseDate(value.to),
  };
};

export const isSameDay = (first, second) =>
  Boolean(
    first &&
      second &&
      first.getFullYear() === second.getFullYear() &&
      first.getMonth() === second.getMonth() &&
      first.getDate() === second.getDate()
  );

export const isBeforeDay = (first, second) =>
  stripTime(first).getTime() < stripTime(second).getTime();

export const isAfterDay = (first, second) =>
  stripTime(first).getTime() > stripTime(second).getTime();

export const isBetweenDays = (date, start, end) =>
  isAfterDay(date, start) && isBeforeDay(date, end);

export const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

export const formatDate = (value, format = "DD MMM YYYY") => {
  const date = parseDate(value);
  if (!date) return "";

  const parts = {
    YYYY: String(date.getFullYear()),
    YY: String(date.getFullYear()).slice(-2),
    MMMM: DEFAULT_MONTH_NAMES[date.getMonth()],
    MMM: DEFAULT_MONTH_SHORT[date.getMonth()],
    MM: String(date.getMonth() + 1).padStart(2, "0"),
    M: String(date.getMonth() + 1),
    DD: String(date.getDate()).padStart(2, "0"),
    D: String(date.getDate()),
  };

  return format.replace(/YYYY|MMMM|MMM|YY|MM|DD|M|D/g, (token) => parts[token]);
};
