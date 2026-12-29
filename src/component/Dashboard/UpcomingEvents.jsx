// UpcomingEvents: Next 4 active events on the Dashboard.
import ListCard from "../reusableComponent/ListCard";

const UpcomingEvents = ({ data, items }) => (
  <ListCard {...data} isEmpty={items.length === 0}>
    {items.map((item) => {
      const date = new Date(item.event_date);
      return (
        <li key={item.id} className="flex items-center gap-3 px-5 py-3">
          <div className="w-12 shrink-0 rounded-lg bg-primary-light text-primary text-center py-1">
            <p className="text-base font-bold leading-none">{isNaN(date) ? "-" : date.getDate()}</p>
            <p className="text-[10px] uppercase">
              {isNaN(date) ? "" : date.toLocaleString("en-IN", { month: "short" })}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-secondary truncate">{item.title}</p>
            <p className="text-xs text-text-muted truncate">
              {item.mode} • {item.time_label || "Time TBA"}
            </p>
          </div>
        </li>
      );
    })}
  </ListCard>
);

export default UpcomingEvents;
