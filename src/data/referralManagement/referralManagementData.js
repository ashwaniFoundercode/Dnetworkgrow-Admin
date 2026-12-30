// Configuration for Referral Management page (no static data)
export const REFERRAL_STATS = [
  { id: "total-ref", label: "Total Referrals", value: "", icon: "Users", tone: "primary", type: "number" },
  { id: "credited", label: "Total Credited", value: "", icon: "Wallet", tone: "primary", type: "currency" },
  { id: "pending", label: "Pending Commission", value: "", icon: "Hourglass", tone: "warning", type: "currency" },
  { id: "paid", label: "Paid Commission", value: "", icon: "Coins", tone: "primary", type: "currency" },
];

export const REFERRAL_PLAN_OPTIONS = ["Silver", "Gold", "Platinum", "Basic", "Pro", "Advance"];
export const REFERRAL_STATUS_OPTIONS = ["Pending", "Credited", "Rejected"];

export const REFERRALS_LIST = [];
