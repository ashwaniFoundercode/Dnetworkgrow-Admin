// formatDate: turns "2026-12-03" into "03 Dec 2026".
export const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (isNaN(date)) return value;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// formatCurrency: turns 125000 into "₹1,25,000".
export const formatCurrency = (value) => {
  if (value === null || value === undefined || value === "") return "-";
  return `₹${Number(value).toLocaleString("en-IN")}`;
};
