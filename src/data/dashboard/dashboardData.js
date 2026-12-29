// Data for Dashboard Overview (12 stat cards and 3 charts)

export const DASHBOARD_TITLE = "Dashboard Overview";

export const DASHBOARD_STATS = [
  { id: "total-users", label: "Total Users", value: 12540, type: "number", icon: "Users", tone: "primary" },
  { id: "today-reg", label: "Today's Registrations", value: 125, type: "number", icon: "UserPlus", tone: "primary" },
  { id: "active-subs", label: "Active Subscriptions", value: 8450, type: "number", icon: "CalendarCheck", tone: "primary" },
  { id: "expired-subs", label: "Expired Subscriptions", value: 1240, type: "number", icon: "CalendarX", tone: "primary" },
  { id: "total-rev", label: "Total Revenue", value: 1245000, type: "currency", icon: "Coins", tone: "primary" },
  { id: "today-rev", label: "Today's Revenue", value: 25450, type: "currency", icon: "HandCoins", tone: "primary" },
  { id: "total-ref", label: "Total Referrals", value: 3240, type: "number", icon: "Share2", tone: "primary" },
  { id: "ref-comm", label: "Referral Commission", value: 125000, type: "currency", icon: "Percent", tone: "primary" },
  { id: "wallet-bal", label: "Total Wallet Balance", value: 85400, type: "currency", icon: "Wallet", tone: "primary" },
  { id: "total-wd", label: "Total Withdrawals", value: 75000, type: "currency", icon: "ArrowDownToLine", tone: "primary" },
  { id: "pending-wd-amt", label: "Pending Withdrawal Amount", value: 15500, type: "currency", icon: "Hourglass", tone: "secondary" },
  { id: "pending-wd-req", label: "Pending Withdrawal Requests", value: 24, type: "number", icon: "FileText", tone: "secondary" },
];

export const REVENUE_OVERVIEW_DATA = [
  { month: "Jul", revenue: 4.9 },
  { month: "Aug", revenue: 6.0 },
  { month: "Sep", revenue: 7.2 },
  { month: "Oct", revenue: 8.3 },
  { month: "Nov", revenue: 10.9 },
  { month: "Dec", revenue: 12.5 },
];

export const USER_GROWTH_DATA = [
  { month: "Jul", newUsers: 730, activeUsers: 1120 },
  { month: "Aug", newUsers: 920, activeUsers: 1320 },
  { month: "Sep", newUsers: 1080, activeUsers: 1550 },
  { month: "Oct", newUsers: 1260, activeUsers: 1770 },
  { month: "Nov", newUsers: 1540, activeUsers: 2070 },
  { month: "Dec", newUsers: 1750, activeUsers: 2320 },
];

export const SUBSCRIPTION_DISTRIBUTION_DATA = [
  { name: "Basic", percent: 30, value: 2535, color: "#0047e1" },
  { name: "Pro", percent: 50, value: 4225, color: "#ff8a1f" },
  { name: "Advance", percent: 20, value: 1690, color: "#8cc4ff" },
];
