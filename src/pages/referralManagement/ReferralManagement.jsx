// Referral Management page with 4 stat cards, filters, and Referral List table
import { useState } from "react";
import { motion } from "motion/react";
import { Coins, Hourglass, Users, Wallet } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/pageHeader";
import StatCard from "../../component/reusableComponent/statCard";
import Card from "../../component/reusableComponent/card";
import FilterBar from "../../component/reusableComponent/filterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
import Calender from "../../component/reusableComponent/calender/calender";
import Table from "../../component/reusableComponent/table";
import UserCell from "../../component/reusableComponent/userCell";
import Badge from "../../component/reusableComponent/badge";
import Pagination from "../../component/reusableComponent/pagination";
import { formatCurrency, formatNumber } from "../../component/reusableComponent/format";
import {
  REFERRALS_LIST,
  REFERRAL_PLAN_OPTIONS,
  REFERRAL_STATS,
  REFERRAL_STATUS_OPTIONS,
} from "../../data/referralManagement/referralManagementData";

const ICON_MAP = { Users, Wallet, Hourglass, Coins };

export default function ReferralManagement() {
  const [search, setSearch] = useState("");
  const [plan, setPlan] = useState("");
  const [refStatus, setRefStatus] = useState("");
  const [regDate, setRegDate] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = REFERRALS_LIST.filter((row) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      row.referredBy.name.toLowerCase().includes(q) ||
      row.referredUser.name.toLowerCase().includes(q) ||
      row.referredUser.id.toLowerCase().includes(q) ||
      row.referredUser.mobile.toLowerCase().includes(q);
    const matchesPlan = !plan || row.plan === plan;
    const matchesStatus = !refStatus || row.refStatus === refStatus;
    return matchesSearch && matchesPlan && matchesStatus;
  });

  function handleReset() {
    setSearch("");
    setPlan("");
    setRefStatus("");
    setRegDate(null);
    setCurrentPage(1);
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    {
      key: "referredBy",
      label: "Referred By",
      render: (row) => (
        <UserCell
          avatar={row.referredBy.avatar}
          name={row.referredBy.name}
          subtext={row.referredBy.id}
        />
      ),
    },
    {
      key: "referredUser",
      label: "Referred User",
      render: (row) => (
        <UserCell
          avatar={row.referredUser.avatar}
          name={row.referredUser.name}
          subtext={row.referredUser.id}
        />
      ),
    },
    { key: "mobile", label: "Mobile", render: (row) => row.referredUser.mobile },
    { key: "regDate", label: "Registration Date" },
    { key: "plan", label: "Purchased Plan" },
    {
      key: "planAmount",
      label: "Plan Amount",
      render: (row) => (row.planAmount ? formatCurrency(row.planAmount) : "—"),
    },
    {
      key: "commission",
      label: "Commission",
      render: (row) => formatCurrency(row.commission),
    },
    {
      key: "refStatus",
      label: "Referral Status",
      align: "center",
      render: (row) => <Badge status={row.refStatus} />,
    },
    {
      key: "commStatus",
      label: "Commission Status",
      align: "center",
      render: (row) => <Badge status={row.commStatus} />,
    },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title="Referral Management" />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {REFERRAL_STATS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Users;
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

      <Card title="Referral List">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, mobile or member ID"
            className="w-full sm:w-[270px]"
          />
          <Select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            options={REFERRAL_PLAN_OPTIONS}
            placeholder="Plan"
            className="w-full sm:w-[130px]"
          />
          <Select
            value={refStatus}
            onChange={(e) => setRefStatus(e.target.value)}
            options={REFERRAL_STATUS_OPTIONS}
            placeholder="Referral Status"
            className="w-full sm:w-[160px]"
          />
          <Calender
            mode="single"
            value={regDate}
            onChange={setRegDate}
            placeholder="Registration Date"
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
