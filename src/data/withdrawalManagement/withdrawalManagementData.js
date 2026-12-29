// Data for Withdrawal Management page
import { getUserById } from "../shared/usersData";

export const WITHDRAWAL_STATS = [
  { id: "total-wd", label: "Total Withdrawals", value: 95500, icon: "Wallet", tone: "primary" },
  { id: "pending-amt", label: "Pending Amount", value: 15500, icon: "Clock", tone: "secondary" },
  { id: "approved-amt", label: "Approved Amount", value: 75000, icon: "CheckCircle2", tone: "success" },
  { id: "rejected-amt", label: "Rejected Amount", value: 5000, icon: "XCircle", tone: "danger" },
];

export const WITHDRAWAL_STATUS_OPTIONS = ["Pending", "Approved", "Successful", "Rejected", "Failed"];
export const WITHDRAWAL_METHOD_OPTIONS = ["Bank", "UPI"];

const RAW_WITHDRAWALS = [
  { id: "WD1042", userId: "DNG1001", amount: 500, charges: 0, payable: 500, method: "Bank", date: "27 Dec 26", time: "03:20 PM", fullDate: "27 Dec 2026, 03:20 PM", status: "Pending", upiId: "rahul@upi", bankName: "State Bank of India", accountNo: "•••• 4582", ifsc: "SBIN0001234" },
  { id: "WD1041", userId: "DNG1002", amount: 1200, charges: 0, payable: 1200, method: "UPI", date: "27 Dec 26", time: "01:40 PM", fullDate: "27 Dec 2026, 01:40 PM", status: "Approved", upiId: "priya.demo@upi", bankName: "HDFC Bank", accountNo: "•••• 1122", ifsc: "HDFC0000123" },
  { id: "WD1040", userId: "DNG1003", amount: 1000, charges: 0, payable: 1000, method: "Bank", date: "26 Dec 26", time: "05:30 PM", fullDate: "26 Dec 2026, 05:30 PM", status: "Pending", upiId: "amit@upi", bankName: "ICICI Bank", accountNo: "•••• 8841", ifsc: "ICIC0000456" },
  { id: "WD1039", userId: "DNG1004", amount: 1500, charges: 0, payable: 1500, method: "UPI", date: "25 Dec 26", time: "10:15 AM", fullDate: "25 Dec 2026, 10:15 AM", status: "Successful", upiId: "neha@upi", bankName: "Axis Bank", accountNo: "•••• 3319", ifsc: "UTIB0000789" },
  { id: "WD1038", userId: "DNG1001", amount: 500, charges: 0, payable: 500, method: "Bank", date: "24 Dec 26", time: "09:45 AM", fullDate: "24 Dec 2026, 09:45 AM", status: "Rejected", upiId: "rahul@upi", bankName: "State Bank of India", accountNo: "•••• 4582", ifsc: "SBIN0001234" },
  { id: "WD1037", userId: "DNG1006", amount: 500, charges: 0, payable: 500, method: "UPI", date: "23 Dec 26", time: "04:20 PM", fullDate: "23 Dec 2026, 04:20 PM", status: "Pending", upiId: "anjali@upi", bankName: "Kotak Bank", accountNo: "•••• 7720", ifsc: "KKBK0000321" },
  { id: "WD1036", userId: "DNG1007", amount: 750, charges: 0, payable: 750, method: "Bank", date: "22 Dec 26", time: "10:30 AM", fullDate: "22 Dec 2026, 10:30 AM", status: "Failed", upiId: "arjun@upi", bankName: "PNB", accountNo: "•••• 9012", ifsc: "PUNB0000654" },
  { id: "WD1035", userId: "DNG1008", amount: 1000, charges: 0, payable: 1000, method: "UPI", date: "21 Dec 26", time: "01:30 PM", fullDate: "21 Dec 2026, 01:30 PM", status: "Successful", upiId: "kavita@upi", bankName: "SBI", accountNo: "•••• 5543", ifsc: "SBIN0000987" },
];

export const INITIAL_WITHDRAWALS = RAW_WITHDRAWALS.map((item) => ({
  ...item,
  user: getUserById(item.userId),
}));
