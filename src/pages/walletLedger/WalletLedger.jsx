// User Wallet Ledger page with profile strip, 4 stat cards, and Wallet Ledger table
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRightSquare, Clock, Coins, Wallet } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Card from "../../component/reusableComponent/card";
import Avatar from "../../component/reusableComponent/avatar";
import Badge from "../../component/reusableComponent/badge";
import StatCard from "../../component/reusableComponent/StatCard";
import FilterBar from "../../component/reusableComponent/FilterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
import Calender from "../../component/reusableComponent/calender/calender";
import Table from "../../component/reusableComponent/table";
import Pagination from "../../component/reusableComponent/Pagination";
import { formatCurrency } from "../../component/reusableComponent/format";
import { ROUTES } from "../../data/shared/appData";
import { getUserById } from "../../data/shared/usersData";
import { LEDGER_ROWS, LEDGER_STATS, LEDGER_TYPE_OPTIONS } from "../../data/walletLedger/walletLedgerData";

const ICON_MAP = { Wallet, ArrowRightSquare, Clock, Coins };

export default function WalletLedger() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getUserById(id);

  const [search, setSearch] = useState("");
  const [txnType, setTxnType] = useState("");
  const [dateRange, setDateRange] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = LEDGER_ROWS.filter((row) => {
    const q = search.trim().toLowerCase();
    const matchesSearch = !q || row.txnId.toLowerCase().includes(q);
    const matchesType = !txnType || row.type === txnType;
    return matchesSearch && matchesType;
  });

  function handleReset() {
    setSearch("");
    setTxnType("");
    setDateRange(null);
    setCurrentPage(1);
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    { key: "txnId", label: "Transaction ID" },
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
    { key: "type", label: "Transaction Type" },
    { key: "description", label: "Description" },
    { key: "opening", label: "Opening Balance", render: (row) => formatCurrency(row.opening) },
    {
      key: "credit",
      label: "Credit",
      render: (row) =>
        row.credit ? (
          <span className="font-semibold text-success">+{formatCurrency(row.credit)}</span>
        ) : (
          "—"
        ),
    },
    {
      key: "debit",
      label: "Debit",
      render: (row) =>
        row.debit ? (
          <span className="font-semibold text-danger">{formatCurrency(row.debit)}</span>
        ) : (
          "—"
        ),
    },
    { key: "closing", label: "Closing Balance", render: (row) => formatCurrency(row.closing) },
    { key: "status", label: "Status", align: "center", render: (row) => <Badge status={row.status} /> },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title="User Wallet Ledger" onBack={() => navigate(ROUTES.WALLETS)} />

      {/* Profile Strip */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Avatar src={user.avatar} name={user.name} size="lg" />
            <h2 className="text-[18px] font-bold text-heading">{user.name}</h2>
          </div>

          <div className="border-l border-line pl-5">
            <p className="text-[11.5px] text-muted">Member ID</p>
            <p className="text-[14px] font-bold text-heading">{user.id}</p>
          </div>

          <div className="border-l border-line pl-5">
            <p className="text-[11.5px] text-muted">Mobile Number</p>
            <p className="text-[14px] font-bold text-heading">{user.mobile}</p>
          </div>

          <Badge status={user.status} />
        </div>
      </Card>

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {LEDGER_STATS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Wallet;
          return (
            <StatCard
              key={item.id}
              icon={<IconComponent size={34} strokeWidth={1.7} />}
              label={item.label}
              value={formatCurrency(item.value)}
              tone={item.tone}
            />
          );
        })}
      </motion.div>

      <Card title="Wallet Ledger">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by transaction ID"
            className="w-full sm:w-[270px]"
          />
          <Select
            value={txnType}
            onChange={(e) => setTxnType(e.target.value)}
            options={LEDGER_TYPE_OPTIONS}
            placeholder="All Transactions"
            className="w-full sm:w-[190px]"
          />
          <Calender
            mode="range"
            value={dateRange}
            onChange={setDateRange}
            placeholder="Date Range"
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
