// Payment Transactions page with 4 stat cards, filters, and Payment History table
import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Coins, IndianRupee, XCircle } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/PageHeader";
import StatCard from "../../component/reusableComponent/StatCard";
import Card from "../../component/reusableComponent/card";
import FilterBar from "../../component/reusableComponent/FilterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
import Calender from "../../component/reusableComponent/calender/calender";
import Table from "../../component/reusableComponent/table";
import UserCell from "../../component/reusableComponent/userCell";
import Badge from "../../component/reusableComponent/badge";
import Pagination from "../../component/reusableComponent/Pagination";
import { formatCurrency, formatNumber } from "../../component/reusableComponent/format";
import {
  PAYMENTS_LIST,
  PAYMENT_PLAN_OPTIONS,
  PAYMENT_STATS,
  PAYMENT_STATUS_OPTIONS,
} from "../../data/paymentTransactions/paymentTransactionsData";

const ICON_MAP = { Coins, IndianRupee, CheckCircle2, XCircle };

export default function PaymentTransactions() {
  const [search, setSearch] = useState("");
  const [plan, setPlan] = useState("");
  const [status, setStatus] = useState("");
  const [paymentDate, setPaymentDate] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = PAYMENTS_LIST.filter((row) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      row.txnId.toLowerCase().includes(q) ||
      row.user.name.toLowerCase().includes(q) ||
      row.user.id.toLowerCase().includes(q) ||
      row.user.mobile.toLowerCase().includes(q);
    const matchesPlan = !plan || row.plan === plan;
    const matchesStatus = !status || row.status === status;
    return matchesSearch && matchesPlan && matchesStatus;
  });

  function handleReset() {
    setSearch("");
    setPlan("");
    setStatus("");
    setPaymentDate(null);
    setCurrentPage(1);
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    { key: "txnId", label: "Transaction ID" },
    {
      key: "user",
      label: "User Details",
      render: (row) => (
        <UserCell avatar={row.user.avatar} name={row.user.name} subtext={row.user.id} />
      ),
    },
    { key: "mobile", label: "Mobile", render: (row) => row.user.mobile },
    { key: "plan", label: "Plan" },
    { key: "amount", label: "Amount", render: (row) => formatCurrency(row.amount) },
    { key: "paymentType", label: "Payment Type" },
    { key: "method", label: "Method" },
    { key: "gatewayRef", label: "Gateway Ref ID" },
    {
      key: "dateTime",
      label: "Date & Time",
      render: (row) => (
        <div className="leading-tight">
          <p className="text-[12.5px] text-heading">{row.date}</p>
          <p className="text-[11px] text-muted">{row.time}</p>
        </div>
      ),
    },
    { key: "status", label: "Status", align: "center", render: (row) => <Badge status={row.status} /> },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title="Payment Transactions" />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {PAYMENT_STATS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Coins;
          const val =
            item.type === "currency"
              ? formatCurrency(item.value)
              : formatNumber(item.value);
          return (
            <StatCard
              key={item.id}
              icon={<IconComponent size={34} strokeWidth={1.7} />}
              label={item.label}
              value={val}
              tone={item.tone}
            />
          );
        })}
      </motion.div>

      <Card title="Payment History">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, mobile, member or transaction ID"
            className="w-full sm:w-[300px]"
          />
          <Select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            options={PAYMENT_PLAN_OPTIONS}
            placeholder="Plan"
            className="w-full sm:w-[130px]"
          />
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={PAYMENT_STATUS_OPTIONS}
            placeholder="Payment Status"
            className="w-full sm:w-[160px]"
          />
          <Calender
            mode="single"
            value={paymentDate}
            onChange={setPaymentDate}
            placeholder="Payment Date"
          />
        </FilterBar>

        <Table columns={columns} rows={filtered} />

        <Pagination
          currentPage={currentPage}
          totalPages={5}
          onPageChange={setCurrentPage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={setRowsPerPage}
        />
      </Card>
    </PageTransition>
  );
}
