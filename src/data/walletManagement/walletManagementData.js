// Data for Wallet Management page
import { getUserById } from "../shared/usersData";

export const WALLET_STATS = [
  { id: "total-bal", label: "Total Wallet Balance", value: 85400, icon: "Wallet", tone: "primary" },
  { id: "total-earn", label: "Total Referral Earnings", value: 175900, icon: "Coins", tone: "primary" },
  { id: "total-wd", label: "Total Withdrawn", value: 75000, icon: "ArrowRightSquare", tone: "primary" },
  { id: "pending-wd", label: "Pending Withdrawals", value: 15500, icon: "Clock", tone: "secondary" },
];

export const BALANCE_FILTER_OPTIONS = [
  { label: "Has Available Balance", value: "available" },
  { label: "Has Pending Withdrawal", value: "pending" },
];

const RAW_WALLETS = [
  { id: "wal-1", userId: "DNG1001", referrals: 24, earnings: 5450, withdrawn: 3000, pending: 500, available: 1950 },
  { id: "wal-2", userId: "DNG1002", referrals: 18, earnings: 3200, withdrawn: 2000, pending: 0, available: 1200 },
  { id: "wal-3", userId: "DNG1003", referrals: 32, earnings: 6750, withdrawn: 2000, pending: 1000, available: 3750 },
  { id: "wal-4", userId: "DNG1004", referrals: 21, earnings: 4500, withdrawn: 1500, pending: 0, available: 3000 },
  { id: "wal-5", userId: "DNG1005", referrals: 12, earnings: 1950, withdrawn: 1000, pending: 0, available: 950 },
  { id: "wal-6", userId: "DNG1006", referrals: 36, earnings: 7200, withdrawn: 2500, pending: 500, available: 4200 },
  { id: "wal-7", userId: "DNG1007", referrals: 20, earnings: 3800, withdrawn: 1500, pending: 0, available: 2300 },
  { id: "wal-8", userId: "DNG1008", referrals: 15, earnings: 2650, withdrawn: 1000, pending: 0, available: 1650 },
];

export const WALLETS_LIST = RAW_WALLETS.map((item) => ({
  ...item,
  user: getUserById(item.userId),
}));
