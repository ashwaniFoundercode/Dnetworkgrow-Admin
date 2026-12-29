// Data for Referral Management page
import { getUserById } from "../shared/usersData";

export const REFERRAL_STATS = [
  { id: "total-ref", label: "Total Referrals", value: 3240, type: "number", icon: "Users", tone: "primary" },
  { id: "paid-ref", label: "Paid Referrals", value: 2850, type: "number", icon: "Wallet", tone: "primary" },
  { id: "pending-ref", label: "Pending Referrals", value: 390, type: "number", icon: "Hourglass", tone: "secondary" },
  { id: "total-comm", label: "Total Commission", value: 125000, type: "currency", icon: "Coins", tone: "primary" },
];

export const REFERRAL_PLAN_OPTIONS = ["Basic", "Pro", "Advance"];
export const REFERRAL_STATUS_OPTIONS = ["Paid", "Pending"];

const RAW_REFERRALS = [
  { id: "ref-1", byId: "DNG1001", userId: "DNG1003", regDate: "28 Dec 26", plan: "Pro", planAmount: 599, commission: 100, refStatus: "Paid", commStatus: "Credited" },
  { id: "ref-2", byId: "DNG1002", userId: "DNG1004", regDate: "28 Dec 26", plan: "Basic", planAmount: 299, commission: 50, refStatus: "Paid", commStatus: "Credited" },
  { id: "ref-3", byId: "DNG1001", userId: "DNG1005", regDate: "27 Dec 26", plan: "—", planAmount: null, commission: 0, refStatus: "Pending", commStatus: "Not Eligible" },
  { id: "ref-4", byId: "DNG1003", userId: "DNG1006", regDate: "27 Dec 26", plan: "Advance", planAmount: 999, commission: 150, refStatus: "Paid", commStatus: "Pending" },
  { id: "ref-5", byId: "DNG1002", userId: "DNG1007", regDate: "26 Dec 26", plan: "Pro", planAmount: 599, commission: 100, refStatus: "Paid", commStatus: "Credited" },
  { id: "ref-6", byId: "DNG1001", userId: "DNG1008", regDate: "26 Dec 26", plan: "Basic", planAmount: 299, commission: 50, refStatus: "Paid", commStatus: "Credited" },
  { id: "ref-7", byId: "DNG1002", userId: "DNG1009", regDate: "25 Dec 26", plan: "—", planAmount: null, commission: 0, refStatus: "Pending", commStatus: "Not Eligible" },
  { id: "ref-8", byId: "DNG1001", userId: "DNG1010", regDate: "24 Dec 26", plan: "Pro", planAmount: 599, commission: 100, refStatus: "Paid", commStatus: "Credited" },
];

export const REFERRALS_LIST = RAW_REFERRALS.map((item) => ({
  ...item,
  referredBy: getUserById(item.byId),
  referredUser: getUserById(item.userId),
}));
