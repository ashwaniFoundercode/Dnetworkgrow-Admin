// Layout: Wraps every admin page with Sidebar + TopBar + page fade animation.
// Also scrolls to top automatically whenever the route changes.
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import useScrollTop from "../../../hook/useScrollTop";
import Sidebar from "../Sidebar";
import TopBar from "../TopBar";
import { GlobalLoader } from "../../LoadingSpinner/LoadingSpinner";
import { adminInfo } from "../../../data/commonData/CommonData";

const Layout = () => {
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useScrollTop();

  return (
    <div className="admin-app min-h-screen bg-website text-text-main">
      <GlobalLoader />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:ml-64 min-h-screen flex flex-col">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <Outlet />
          </motion.div>
        </main>

        <footer className="px-4 sm:px-6 lg:px-8 py-4 text-xs text-text-muted border-t border-border-soft bg-white">
          {adminInfo.copyright}
        </footer>
      </div>
    </div>
  );
};

export default Layout;
