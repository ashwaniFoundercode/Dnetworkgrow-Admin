// EmptyState: Friendly message shown when a table or list has no records.
import DynamicIcon from "../DynamicIcon";

const EmptyState = ({ icon = "Inbox", message = "No records found." }) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    <div className="w-14 h-14 rounded-full bg-primary-light text-primary flex items-center justify-center mb-3">
      <DynamicIcon name={icon} className="w-6 h-6" />
    </div>
    <p className="text-sm text-text-muted">{message}</p>
  </div>
);

export default EmptyState;
