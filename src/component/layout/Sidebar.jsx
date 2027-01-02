// Fixed/collapsible sidebar with gradient background, white logo box, and 14 menu items + Logout
// Props: collapsed, mobileOpen, onCloseMobile
import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  CalendarDays,
  ChartNoAxesColumn,
  CreditCard,
  FileText,
  Home,
  Image,
  Layers,
  LogOut,
  MessageSquareText,
  Network,
  Percent,
  Settings,
  Upload,
  Users,
  Wallet,
} from "lucide-react";
import { BRAND, ROUTES, SIDEBAR_MENU } from "../../data/shared/appData";
import { showSuccessToast } from "../reusableComponent/toastMessage/toast";
import logoImg from "../../assets/dnetworkgrow.png";

const ICON_MAP = {
  Home,
  Users,
  Layers,
  CalendarDays,
  CreditCard,
  Image,
  MessageSquareText,
  Network,
  Percent,
  Wallet,
  Upload,
  Bell,
  ChartNoAxesColumn,
  Settings,
  FileText,
};

export default function Sidebar({
  collapsed = false,
  mobileOpen = false,
  onCloseMobile,
}) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  function isItemActive(path) {
    if (path === ROUTES.DASHBOARD) return location.pathname === ROUTES.DASHBOARD;
    return location.pathname.startsWith(path);
  }

  return (
    <>
      {mobileOpen ? (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-heading/50 lg:hidden"
        />
      ) : null}

      <motion.aside
        animate={{ width: collapsed ? 76 : 270 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={`fixed top-0 left-0 z-50 h-screen bg-gradient-to-b from-[#00298c] via-[#00237a] to-[#001857] text-white flex flex-col shrink-0 select-none transition-transform duration-200 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
      >
        {/* White Logo Box (270 x 58px) */}
        <div className="h-[68px] bg-white flex items-center justify-center px-4 border-b border-line shrink-0">
          <div className="flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={collapsed ? "favicon" : "logo"}
                src={collapsed ? "/flaticon.png" : logoImg}
                alt={BRAND.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={
                  collapsed
                    ? "h-9 w-9 object-contain shrink-0"
                    : "h-9 w-48 object-contain shrink-0"
                }
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Menu Items (starts 18px below) */}
        <nav className="flex-1 overflow-y-auto overscroll-contain pt-[18px] pb-4 space-y-1 hide-scrollbar">
          {SIDEBAR_MENU.map((item) => {
            const IconComponent = ICON_MAP[item.icon] || Home;
            const active = isItemActive(item.path);

            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={onCloseMobile}
                title={collapsed ? item.label : undefined}
                className={`mx-[10px] h-[38px] rounded-[6px] px-3 flex items-center gap-[18px] text-[14px] transition-colors ${active
                  ? "bg-[#1c54c8]/75 text-white font-semibold border-l-[3px] border-secondary"
                  : "text-white/90 hover:bg-white/10"
                  }`}
              >
                <IconComponent size={20} className="shrink-0" />
                {!collapsed ? <span className="truncate">{item.label}</span> : null}
              </Link>
            );
          })}

          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem("authToken");
                showSuccessToast("Logged out successfully");
                if (onCloseMobile) onCloseMobile();
                navigate(ROUTES.LOGIN, { replace: true });
              }}
              title={collapsed ? "Logout" : undefined}
              className="w-[calc(100%-20px)] mx-[10px] h-[38px] rounded-[6px] px-3 flex items-center gap-[18px] text-[14px] text-white/90 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <LogOut size={20} className="shrink-0" />
              {!collapsed ? <span>Logout</span> : null}
            </button>
          </div>
        </nav>
      </motion.aside>
    </>
  );
}
