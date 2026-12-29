// StatusBadge: Small coloured pill (New, Confirmed, Active...). Colours come from statusStyles in CommonData.js.
import { statusStyles } from "../../../data/commonData/CommonData";

const StatusBadge = ({ value, label, className = "" }) => {
  const style = statusStyles[value] || "bg-gray-100 text-text-muted";
  const text = label || String(value || "-").replace(/_/g, " ");

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize whitespace-nowrap ${style} ${className}`}
    >
      {text}
    </span>
  );
};

export default StatusBadge;
