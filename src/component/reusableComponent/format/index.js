// Formats a number as Indian Rupee currency, e.g. 1245000 -> ₹12,45,000
const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatCurrency(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return "₹0";
  }
  return inrFormatter.format(Number(amount));
}

// Formats a number with Indian comma grouping, e.g. 12540 -> 12,540
const numberFormatter = new Intl.NumberFormat("en-IN");

export function formatNumber(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "0";
  }
  return numberFormatter.format(Number(value));
}
