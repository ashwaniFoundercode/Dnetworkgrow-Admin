// Reusable status badge with centralized status-to-color mapping
// Props: status, className

const STATUS_STYLES = {
  Active: "bg-success-bg text-success",
  Successful: "bg-success-bg text-success",
  Paid: "bg-success-bg text-success",
  Credited: "bg-success-bg text-success",
  Blocked: "bg-danger-bg text-danger",
  Expired: "bg-danger-bg text-danger",
  Failed: "bg-danger-bg text-danger",
  Rejected: "bg-danger-bg text-danger",
  Pending: "bg-warning-bg text-warning",
  "Expiring Soon": "bg-warning-bg text-warning",
  Inactive: "bg-neutral-bg text-muted",
  "Not Eligible": "bg-neutral-bg text-muted",
  Reversed: "bg-neutral-bg text-muted",
  Approved: "bg-primary-light text-primary",
};

export default function Badge({ status = "", className = "" }) {
  const styleClass = STATUS_STYLES[status] || "bg-neutral-bg text-muted";

  return (
    <span
      className={`inline-flex items-center justify-center min-w-[82px] h-6 px-2.5 rounded-full text-[12px] font-semibold whitespace-nowrap ${styleClass} ${className}`}
    >
      {status}
    </span>
  );
}
