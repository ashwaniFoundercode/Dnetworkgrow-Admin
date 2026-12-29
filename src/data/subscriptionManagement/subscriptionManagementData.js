// Data for Subscription Management page
import { getUserById } from "../shared/usersData";

export const SUBSCRIPTION_STATS = [
  { id: "total-subs", label: "Total Subscriptions", value: 10450, icon: "Layers", tone: "primary" },
  { id: "active-subs", label: "Active Subscriptions", value: 8450, icon: "CalendarCheck", tone: "primary" },
  { id: "expired-subs", label: "Expired Subscriptions", value: 2000, icon: "CalendarX", tone: "primary" },
  { id: "expiring-soon", label: "Expiring Soon", value: 350, icon: "BellRing", tone: "primary" },
];

export const SUBSCRIPTION_PLAN_OPTIONS = ["Basic", "Pro", "Advance"];
export const SUBSCRIPTION_STATUS_OPTIONS = ["Active", "Expiring Soon", "Expired"];

const RAW_SUBSCRIPTIONS = [
  { id: "SUB1001", userId: "DNG1001", plan: "Pro", amount: 599, validity: "30 Days", activation: "28 Dec 26", expiry: "27 Jan 27", daysLeft: 29, status: "Active" },
  { id: "SUB1002", userId: "DNG1002", plan: "Basic", amount: 299, validity: "30 Days", activation: "16 Dec 26", expiry: "15 Jan 27", daysLeft: 17, status: "Active" },
  { id: "SUB1003", userId: "DNG1003", plan: "Advance", amount: 999, validity: "30 Days", activation: "04 Dec 26", expiry: "03 Jan 27", daysLeft: 5, status: "Expiring Soon" },
  { id: "SUB1004", userId: "DNG1004", plan: "Pro", amount: 599, validity: "30 Days", activation: "25 Nov 26", expiry: "25 Dec 26", daysLeft: 0, status: "Expired" },
  { id: "SUB1005", userId: "DNG1005", plan: "Basic", amount: 299, validity: "30 Days", activation: "19 Dec 26", expiry: "18 Jan 27", daysLeft: 20, status: "Active" },
  { id: "SUB1006", userId: "DNG1006", plan: "Advance", amount: 999, validity: "30 Days", activation: "02 Dec 26", expiry: "01 Jan 27", daysLeft: 3, status: "Expiring Soon" },
  { id: "SUB1007", userId: "DNG1007", plan: "Pro", amount: 599, validity: "30 Days", activation: "28 Nov 26", expiry: "28 Dec 26", daysLeft: 0, status: "Expired" },
  { id: "SUB1008", userId: "DNG1008", plan: "Basic", amount: 299, validity: "30 Days", activation: "26 Dec 26", expiry: "25 Jan 27", daysLeft: 27, status: "Active" },
];

export const SUBSCRIPTIONS_LIST = RAW_SUBSCRIPTIONS.map((item) => {
  const user = getUserById(item.userId);
  return { ...item, user };
});
