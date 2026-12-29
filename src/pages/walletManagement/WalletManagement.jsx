// Wallet Management page with 4 stat cards, filters, and User Wallet List table
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRightSquare, Clock, Coins, Wallet } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/pageHeader";
import StatCard from "../../component/reusableComponent/statCard";
import Card from "../../component/reusableComponent/card";
import FilterBar from "../../component/reusableComponent/filterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
import Table from "../../component/reusableComponent/table";
import UserCell from "../../component/reusableComponent/userCell";
import Button from "../../component/reusableComponent/button";
import Pagination from "../../component/reusableComponent/pagination";
import { formatCurrency } from "../../component/reusableComponent/format";
import {
  BALANCE_FILTER_OPTIONS,
  WALLETS_LIST,
  WALLET_STATS,
} from "../../data/walletManagement/walletManagementData";

const ICON_MAP = { Wallet, Coins, ArrowRightSquare, Clock };

export default function WalletManagement() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [balanceFilter, setBalanceFilter] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = WALLETS_LIST.filter((row) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      row.user.name.toLowerCase().includes(q) ||
      row.user.id.toLowerCase().includes(q) ||
      row.user.mobile.toLowerCase().includes(q);
    const matchesBalance =
      !balanceFilter ||
      (balanceFilter === "available" && row.available > 0) ||
      (balanceFilter === "pending" && row.pending > 0);
    return matchesSearch && matchesBalance;
  });

  function handleReset() {
    setSearch("");
    setBalanceFilter("");
    setCurrentPage(1);
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    {
      key: "user",
      label: "User Details",
      render: (row) => (
        <UserCell avatar={row.user.avatar} name={row.user.name} subtext={row.user.id} />
      ),
    },
    { key: "mobile", label: "Mobile Number", render: (row) => row.user.mobile },
    { key: "referrals", label: "Total Referrals", align: "center" },
    { key: "earnings", label: "Total Earnings", render: (row) => formatCurrency(row.earnings) },
    { key: "withdrawn", label: "Total Withdrawn", render: (row) => formatCurrency(row.withdrawn) },
    {
      key: "pending",
      label: "Pending Withdrawal",
      render: (row) => (
        <span className="font-bold text-secondary">{formatCurrency(row.pending)}</span>
      ),
    },
    {
      key: "available",
      label: "Available Balance",
      render: (row) => (
        <span className="font-bold text-success">{formatCurrency(row.available)}</span>
      ),
    },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <Button size="sm" onClick={() => navigate(`/wallets/${row.user.id}`)}>
          View Ledger
        </Button>
      ),
    },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title="Wallet Management" />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {WALLET_STATS.map((item) => {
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

      <Card title="User Wallet List">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, mobile or member ID"
            className="w-full sm:w-[320px]"
          />
          <Select
            value={balanceFilter}
            onChange={(e) => setBalanceFilter(e.target.value)}
            options={BALANCE_FILTER_OPTIONS}
            placeholder="All Balances"
            className="w-full sm:w-[240px]"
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
