// Data for Payment Transactions page
import { getUserById } from "../shared/usersData";

export const PAYMENT_STATS = [
  { id: "total-rev", label: "Total Revenue", value: 1245000, type: "currency", icon: "Coins", tone: "primary" },
  { id: "today-rev", label: "Today's Revenue", value: 25450, type: "currency", icon: "IndianRupee", tone: "primary" },
  { id: "success-pay", label: "Successful Payments", value: 10450, type: "number", icon: "CheckCircle2", tone: "success" },
  { id: "failed-pay", label: "Failed Payments", value: 125, type: "number", icon: "XCircle", tone: "danger" },
];

export const PAYMENT_PLAN_OPTIONS = ["Basic", "Pro", "Advance"];
export const PAYMENT_STATUS_OPTIONS = ["Successful", "Pending", "Failed"];

const RAW_PAYMENTS = [
  { id: "pay-1", txnId: "TXN102458", userId: "DNG1001", plan: "Pro", amount: 599, paymentType: "New", method: "UPI", gatewayRef: "PAY102548", date: "29 Dec 26", time: "11:30 AM", status: "Successful" },
  { id: "pay-2", txnId: "TXN102457", userId: "DNG1002", plan: "Basic", amount: 299, paymentType: "Renewal", method: "Card", gatewayRef: "PAY102547", date: "29 Dec 26", time: "10:15 AM", status: "Successful" },
  { id: "pay-3", txnId: "TXN102456", userId: "DNG1003", plan: "Advance", amount: 999, paymentType: "Upgrade", method: "UPI", gatewayRef: "PAY102546", date: "29 Dec 26", time: "09:45 AM", status: "Pending" },
  { id: "pay-4", txnId: "TXN102455", userId: "DNG1004", plan: "Pro", amount: 599, paymentType: "New", method: "Net Banking", gatewayRef: "PAY102545", date: "28 Dec 26", time: "06:30 PM", status: "Failed" },
  { id: "pay-5", txnId: "TXN102454", userId: "DNG1005", plan: "Basic", amount: 299, paymentType: "New", method: "UPI", gatewayRef: "PAY102544", date: "28 Dec 26", time: "05:15 PM", status: "Successful" },
  { id: "pay-6", txnId: "TXN102454", userId: "DNG1006", plan: "Advance", amount: 999, paymentType: "Upgrade", method: "Card", gatewayRef: "PAY102543", date: "28 Dec 26", time: "04:40 PM", status: "Successful" },
  { id: "pay-7", txnId: "TXN102454", userId: "DNG1007", plan: "Pro", amount: 599, paymentType: "Renewal", method: "UPI", gatewayRef: "PAY102542", date: "28 Dec 26", time: "02:15 PM", status: "Failed" },
  { id: "pay-8", txnId: "TXN102451", userId: "DNG1008", plan: "Basic", amount: 299, paymentType: "New", method: "UPI", gatewayRef: "PAY102541", date: "28 Dec 26", time: "01:10 PM", status: "Successful" },
];

export const PAYMENTS_LIST = RAW_PAYMENTS.map((item) => {
  const user = getUserById(item.userId);
  return { ...item, user };
});
