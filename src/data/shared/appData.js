// Shared app configuration: routes, brand info, sidebar menu, and admin profile
import { ROUTES } from "../../constant/router";

export { ROUTES };

export const BRAND = {
  name: "Dnetwrokgrow",
  tagline: "Connect • Grow • Succeed",
  authHeadingWhite: "Manage Your Business.",
  authHeadingOrange: "Power Your Growth.",
};

export const ADMIN_PROFILE = {
  name: "Admin",
  email: "admin@dnetwrokgrow.com",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop&crop=face",
};

export const SIDEBAR_MENU = [
  { id: "dashboard", label: "Dashboard", icon: "Home", path: ROUTES.DASHBOARD },
  { id: "users", label: "User Management", icon: "Users", path: ROUTES.USERS },
  { id: "plans", label: "Subscription Plans", icon: "Layers", path: ROUTES.PLANS },
  { id: "subscriptions", label: "Subscription Management", icon: "CalendarDays", path: ROUTES.SUBSCRIPTIONS },
  { id: "payments", label: "Payment Transactions", icon: "CreditCard", path: ROUTES.PAYMENTS },
  { id: "banners", label: "Banner Management", icon: "Image", path: ROUTES.BANNERS },
  { id: "home-messages", label: "Home Message Management", icon: "MessageSquareText", path: ROUTES.HOME_MESSAGES },
  { id: "documents", label: "Document Management", icon: "FileText", path: ROUTES.DOCUMENTS },
  { id: "referrals", label: "Referral Management", icon: "Network", path: ROUTES.REFERRALS },
  { id: "commission", label: "Referral Commission", icon: "Percent", path: ROUTES.COMMISSION },
  { id: "wallets", label: "Wallet Management", icon: "Wallet", path: ROUTES.WALLETS },
  { id: "withdrawals", label: "Withdrawal Management", icon: "Upload", path: ROUTES.WITHDRAWALS },
  { id: "notifications", label: "Notifications", icon: "Bell", path: ROUTES.NOTIFICATIONS },
  { id: "reports", label: "Reports & Analytics", icon: "ChartNoAxesColumn", path: ROUTES.REPORTS },
  { id: "settings", label: "General Settings", icon: "Settings", path: ROUTES.SETTINGS },
  { id: "pages", label: "Page Management", icon: "FileText", path: ROUTES.PAGES },
];

export const HEADER_DATE_RANGE_DEFAULT = "01 Dec - 29 Dec 2026";
