// Data for Reports & Analytics page

export const REPORTS_STATS = [
  { id: "total-users", label: "Total Users", value: 12540, type: "number", icon: "Users", tone: "primary" },
  { id: "new-users", label: "New Users", value: 1250, type: "number", icon: "UserPlus", tone: "primary" },
  { id: "active-subs", label: "Active Subscriptions", value: 8450, type: "number", icon: "Layers", tone: "primary" },
  { id: "expired-subs", label: "Expired Subscriptions", value: 2000, type: "number", icon: "CalendarX", tone: "primary" },
  { id: "total-rev", label: "Total Revenue", value: 1245000, type: "currency", icon: "Coins", tone: "primary" },
  { id: "ref-comm", label: "Referral Commission", value: 175900, type: "currency", icon: "Percent", tone: "primary" },
  { id: "total-wd", label: "Total Withdrawn", value: 75000, type: "currency", icon: "ArrowDownToLine", tone: "primary" },
  { id: "pending-wd", label: "Pending Withdrawal", value: 15500, type: "currency", icon: "Hourglass", tone: "primary" },
];

export const REVENUE_GROWTH_DATA = [
  { date: "Dec 1", value: 2.7 },
  { date: "Dec 7", value: 4.4 },
  { date: "Dec 14", value: 6.0 },
  { date: "Dec 21", value: 8.8 },
  { date: "Dec 28", value: 12.45 },
];

export const SUBSCRIPTION_SALES_DATA = [
  { date: "Dec 1", basic: 400, pro: 720, advance: 370 },
  { date: "Dec 7", basic: 600, pro: 940, advance: 510 },
  { date: "Dec 14", basic: 780, pro: 1270, advance: 700 },
  { date: "Dec 21", basic: 1100, pro: 1650, advance: 1000 },
  { date: "Dec 28", basic: 1360, pro: 2180, advance: 1320 },
];

export const USER_REGISTRATIONS_DATA = [
  { date: "Dec 1", users: 50 },
  { date: "Dec 7", users: 100 },
  { date: "Dec 14", users: 75 },
  { date: "Dec 21", users: 125 },
  { date: "Dec 28", users: 125 },
];

export const DATE_WISE_REPORT_ROWS = [
  { id: "rep-1", date: "28 Dec 2026", newUsers: 125, plansSold: 45, revenue: 25450, referrals: 24, commission: 4500, withdrawals: 2500 },
  { id: "rep-2", date: "27 Dec 2026", newUsers: 98, plansSold: 32, revenue: 18500, referrals: 18, commission: 3200, withdrawals: 1500 },
  { id: "rep-3", date: "26 Dec 2026", newUsers: 110, plansSold: 38, revenue: 21500, referrals: 20, commission: 3800, withdrawals: 2000 },
];
