// Main admin shell holding fixed Sidebar, Header, and animated page Outlet
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { HEADER_DATE_RANGE_DEFAULT, ROUTES, SIDEBAR_MENU } from "../../data/shared/appData";

const HIDE_HEADER_DATE_PICKER_PATHS = [
  ROUTES.NOTIFICATIONS,
  ROUTES.REPORTS,
  ROUTES.SETTINGS,
  ROUTES.PAGES,
];

function getBreadcrumb(pathname) {
  if (pathname.startsWith("/users/")) return "User Management  /  User Details";
  if (pathname === ROUTES.ADD_PLAN) return "Subscription Plans  /  Add New Plan";
  if (pathname.endsWith("/edit") && pathname.startsWith("/plans/")) {
    return "Subscription Plans  /  Edit Plan";
  }
  if (pathname.startsWith("/wallets/")) return "Wallet Management  /  User Wallet Ledger";

  const matched = SIDEBAR_MENU.find((item) => item.path === pathname);
  return matched ? matched.label : "Dashboard";
}

export default function AdminLayout() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dateRange, setDateRange] = useState(HEADER_DATE_RANGE_DEFAULT);

  const showDatePicker = !HIDE_HEADER_DATE_PICKER_PATHS.includes(location.pathname);
  const breadcrumb = getBreadcrumb(location.pathname);

  function handleToggleSidebar() {
    if (window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setCollapsed((prev) => !prev);
    }
  }

  return (
    <div className="min-h-screen flex bg-page">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-250 ${
          collapsed ? "lg:pl-[76px]" : "lg:pl-[270px]"
        }`}
      >
        <Header
          onToggleSidebar={handleToggleSidebar}
          breadcrumb={breadcrumb}
          showDatePicker={showDatePicker}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
        />

        <main className="flex-1 p-5">
          <AnimatePresence mode="wait">
            <Outlet key={location.pathname} />
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
