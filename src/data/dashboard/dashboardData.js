// Dashboard configuration (stat card mapping and chart colors; values come from API)
export const DASHBOARD_TITLE = "Dashboard Overview";

export const DASHBOARD_STAT_CONFIG = [
  { id: "total-users", key: "totalUsers", label: "Total Users", icon: "Users", tone: "primary", type: "number" },
  { id: "today-reg", key: "todayRegistrations", label: "Today's Registrations", icon: "UserPlus", tone: "primary", type: "number" },
  { id: "active-subs", key: "activeSubscriptions", label: "Active Subscriptions", icon: "CalendarCheck", tone: "primary", type: "number" },
  { id: "expired-subs", key: "expiredSubscriptions", label: "Expired Subscriptions", icon: "CalendarX", tone: "primary", type: "number" },
  { id: "total-rev", key: "totalRevenue", label: "Total Revenue", icon: "Coins", tone: "primary", type: "currency" },
  { id: "today-rev", key: "todayRevenue", label: "Today's Revenue", icon: "HandCoins", tone: "primary", type: "currency" },
  { id: "total-ref", key: "totalReferrals", label: "Total Referrals", icon: "Share2", tone: "primary", type: "number" },
  { id: "ref-comm", key: "totalReferralCommission", label: "Referral Commission", icon: "Percent", tone: "primary", type: "currency" },
  { id: "wallet-bal", key: "totalWalletBalance", label: "Total Wallet Balance", icon: "Wallet", tone: "primary", type: "currency" },
  { id: "total-with", key: "totalWithdrawals", label: "Total Withdrawals", icon: "ArrowDownToLine", tone: "primary", type: "currency" },
  { id: "pending-amt", key: "pendingWithdrawalAmount", label: "Pending Withdrawal Amount", icon: "Hourglass", tone: "warning", type: "currency" },
  { id: "pending-req", key: "pendingWithdrawalRequests", label: "Pending Withdrawal Requests", icon: "FileText", tone: "warning", type: "number" },
];

export const DISTRIBUTION_COLORS = ["#0047e1", "#ff8a1f", "#8cc4ff", "#15803d", "#dc1f2e"];
