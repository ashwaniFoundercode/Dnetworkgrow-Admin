// RecentRegistrations: Latest 6 programme registrations on the Dashboard.
import ListCard from "../reusableComponent/ListCard";
import StatusBadge from "../reusableComponent/StatusBadge";

const RecentRegistrations = ({ data, items }) => (
  <ListCard {...data} isEmpty={items.length === 0}>
    {items.map((item) => (
      <li key={item.id} className="flex items-center justify-between gap-3 px-5 py-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-secondary truncate">{item.full_name}</p>
          <p className="text-xs text-text-muted truncate">{item.programme_title || "General registration"}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <StatusBadge value={item.status} />
          {item.payment_status && <StatusBadge value={item.payment_status} />}
        </div>
      </li>
    ))}
  </ListCard>
);

export default RecentRegistrations;
