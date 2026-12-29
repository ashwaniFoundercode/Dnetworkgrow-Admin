// RecentEnquiries: Latest 6 enquiries on the Dashboard.
import ListCard from "../reusableComponent/ListCard";
import StatusBadge from "../reusableComponent/StatusBadge";
import { formatDate } from "../../utils/formatDate";

const RecentEnquiries = ({ data, items }) => (
  <ListCard {...data} isEmpty={items.length === 0}>
    {items.map((item) => (
      <li key={item.id} className="flex items-center justify-between gap-3 px-5 py-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-secondary truncate">{item.full_name}</p>
          <p className="text-xs text-text-muted truncate">
            {item.enquiry_type} • {formatDate(item.created_at)}
          </p>
        </div>
        <StatusBadge value={item.status} />
      </li>
    ))}
  </ListCard>
);

export default RecentEnquiries;
