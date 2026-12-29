// ListCard: White card with a title and a "View all" link. Used for the Dashboard lists.
import { Link } from "react-router-dom";
import DynamicIcon from "../DynamicIcon";
import EmptyState from "../EmptyState";
import { FadeUp } from "../MotionWrapper";

const ListCard = ({ title, icon, link, emptyText, isEmpty, children, className = "" }) => (
  <FadeUp className={className}>
    <div className="bg-white rounded-2xl border border-border-soft shadow-xs h-full">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border-soft">
        <h3 className="flex items-center gap-2 text-base font-bold text-secondary">
          <DynamicIcon name={icon} className="w-4 h-4 text-primary" />
          {title}
        </h3>
        <Link to={link} className="text-xs font-semibold text-primary hover:underline">
          View all
        </Link>
      </div>
      {isEmpty ? <EmptyState message={emptyText} /> : <ul className="divide-y divide-border-soft/70">{children}</ul>}
    </div>
  </FadeUp>
);

export default ListCard;
