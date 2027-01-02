// Configuration for User Details page (values come from GET /admin/users/:id)
export const USER_DETAILS_STATS = [
  { id: "wallet-bal", key: "balance", label: "Wallet Balance", value: "", icon: "Wallet", tone: "primary" },
  { id: "ref-earn", key: "referralEarnings", label: "Referral Earnings", value: "", icon: "Users", tone: "primary" },
  { id: "total-wd", key: "totalWithdrawn", label: "Total Withdrawn", value: "", icon: "Upload", tone: "primary" },
  { id: "pending-wd", key: "pendingWithdrawal", label: "Pending Withdrawal", value: "", icon: "Clock", tone: "secondary" },
];

export const BUSINESS_ACTIVITY = [
  { id: "prospects", key: "prospects", label: "Prospects", value: "" },
  { id: "followups", key: "followups", label: "Follow-ups", value: "" },
  { id: "presentations", key: "presentations", label: "Presentations", value: "" },
  { id: "joining", key: "joinings", label: "Joining", value: "" },
  { id: "leads", key: "capturedLeads", label: "Captured Leads", value: "" },
];
