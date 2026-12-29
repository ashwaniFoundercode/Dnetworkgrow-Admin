// TopBar: White bar at the top of the admin area (menu button, current page name, website link, admin name).
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { adminInfo, sidebarMenu, STORAGE_KEYS } from "../../../data/commonData/CommonData";
import DynamicIcon from "../DynamicIcon";
import ROUTER from "../../../constants/router";

const allMenuItems = sidebarMenu.flatMap((group) => group.items);

const TopBar = ({ onMenuClick }) => {
  const navigate  = useNavigate();
  const { pathname } = useLocation();
  const currentPage = allMenuItems.find((item) => item.path === pathname);
  const [theme, setTheme] = useState(
    () => localStorage.getItem(STORAGE_KEYS.theme) || "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
  };

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-border-soft">
      <div className="flex items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8 py-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="lg:hidden w-9 h-9 shrink-0 rounded-lg flex items-center justify-center text-secondary hover:bg-primary-light cursor-pointer"
          >
            <DynamicIcon name="Menu" className="w-5 h-5" />
          </button>
          <h2 className="truncate text-sm sm:text-base font-semibold text-secondary">{currentPage?.label || "Admin Panel"}</h2>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={adminInfo.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline whitespace-nowrap"
          >
            <DynamicIcon name="ExternalLink" className="w-3.5 h-3.5 " />
            View Website
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            role="switch"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-checked={theme === "dark"}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="group inline-flex min-h-10 items-center gap-2 rounded-full px-1.5 sm:px-2 text-secondary transition hover:bg-primary-light/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer active:scale-95"
          >
            <span
              aria-hidden="true"
              className={`relative flex h-7 w-12 shrink-0 items-center rounded-full border p-0.5 transition-colors duration-300 ${theme === "dark"
                  ? "border-slate-600 bg-slate-700"
                  : "border-amber-200 bg-amber-100"
                }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full shadow-sm transition-all duration-300 ${theme === "dark"
                    ? "translate-x-5 bg-primary text-white shadow-primary/30"
                    : "translate-x-0 bg-white text-amber-500"
                  }`}
              >
                <DynamicIcon name={theme === "dark" ? "Moon" : "Sun"} className="h-3.5 w-3.5" />
              </span>
            </span>
            <span className="hidden text-xs font-medium sm:inline">
              {theme === "dark" ? "Light" : "Dark"}
            </span>
          </button>
          <button className="flex items-center gap-2.5"
            type="button"
            aria-label="Admin profile"
            title="Admin profile"
            onClick={() => navigate(ROUTER?.CHANGEPASSWORD)}
          >
            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
              {adminInfo.userName.charAt(0)}
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="text-sm font-semibold text-secondary">{adminInfo.userName}</p>
              <p className="text-[11px] text-text-muted">{adminInfo.userRole}</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
