// Data for User Wallet Ledger page

export const LEDGER_STATS = [
  { id: "earn", label: "Total Earnings", value: 5450, icon: "Wallet", tone: "primary" },
  { id: "wd", label: "Total Withdrawn", value: 3000, icon: "ArrowRightSquare", tone: "primary" },
  { id: "pend", label: "Pending Withdrawal", value: 500, icon: "Clock", tone: "secondary" },
  { id: "avail", label: "Available Balance", value: 1950, icon: "Coins", tone: "primary" },
];

export const LEDGER_TYPE_OPTIONS = [
  "Referral Commission",
  "Withdrawal Hold",
  "Withdrawal Reversal",
];

export const LEDGER_ROWS = [
  { id: "led-1", txnId: "TXN102458", date: "28 Dec 26", time: "11:30 AM", type: "Referral Commission", description: "Amit Singh - Pro", opening: 1850, credit: 100, debit: null, closing: 1950, status: "Successful" },
  { id: "led-2", txnId: "TXN102457", date: "27 Dec 26", time: "03:20 PM", type: "Withdrawal Hold", description: "WD1042", opening: 2350, credit: null, debit: 500, closing: 1850, status: "Pending" },
  { id: "led-3", txnId: "TXN102456", date: "26 Dec 26", time: "10:15 AM", type: "Referral Commission", description: "Priya Verma - Basic", opening: 2300, credit: 50, debit: null, closing: 2350, status: "Successful" },
  { id: "led-4", txnId: "TXN102455", date: "25 Dec 26", time: "02:30 PM", type: "Withdrawal Reversal", description: "WD1038", opening: 1800, credit: 500, debit: null, closing: 2300, status: "Successful" },
  { id: "led-5", txnId: "TXN102454", date: "24 Dec 26", time: "09:45 AM", type: "Withdrawal Hold", description: "WD1038", opening: 2300, credit: null, debit: 500, closing: 1800, status: "Reversed" },
];
