// Top header bar (58px) with menu toggle, breadcrumb, optional date range picker, Bell, and Admin profile
// Props: onToggleSidebar, breadcrumb, showDatePicker, dateRange, onDateRangeChange
import { Bell, ChevronDown, Menu } from "lucide-react";
import { ADMIN_PROFILE } from "../../data/shared/appData";
import Avatar from "../reusableComponent/avatar";
import Calender from "../reusableComponent/calender/calender";

export default function Header({
  onToggleSidebar,
  breadcrumb = "Dashboard",
  showDatePicker = true,
  dateRange,
  onDateRangeChange,
}) {
  return (
    <header className="sticky top-0 z-30 h-[68px] bg-surface border-b border-line px-5 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-3.5 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-1.5 rounded-md text-heading hover:bg-page cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <span className="text-[14px] font-medium text-heading truncate">
          {breadcrumb}
        </span>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        {showDatePicker ? (
          <div className="hidden sm:block">
            <Calender
              mode="range"
              value={dateRange}
              onChange={onDateRangeChange}
              placeholder="01 Dec - 29 Dec 2026"
            />
          </div>
        ) : null}

        <button
          type="button"
          className="relative p-1.5 rounded-md text-heading hover:bg-page cursor-pointer"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <button
          type="button"
          className="flex items-center gap-2 cursor-pointer"
        >
          <Avatar
            src={ADMIN_PROFILE.avatar}
            name={ADMIN_PROFILE.name}
            size="md"
            className="h-9 w-9"
          />
          <span className="hidden sm:inline text-[14px] font-semibold text-heading">
            {ADMIN_PROFILE.name}
          </span>
          <ChevronDown size={15} className="text-muted" />
        </button>
      </div>
    </header>
  );
}
