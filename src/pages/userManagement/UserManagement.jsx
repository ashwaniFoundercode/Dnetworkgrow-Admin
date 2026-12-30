// User Management page with 4 stat cards, filters, and Registered Users table
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { CalendarCheck, Lock, UserPlus, Users } from "lucide-react";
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
import Button from "../../component/reusableComponent/button";
import Pagination from "../../component/reusableComponent/pagination";
import { formatCurrency, formatNumber } from "../../component/reusableComponent/format";
import {
  ACCOUNT_STATUS_OPTIONS,
  PLAN_STATUS_OPTIONS,
  REGISTERED_USERS_LIST,
  USER_MANAGEMENT_STATS,
  USER_MANAGEMENT_TITLE,
} from "../../data/userManagement/userManagementData";

const ICON_MAP = { Users, CalendarCheck, Lock, UserPlus };

export default function UserManagement() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [accountStatus, setAccountStatus] = useState("");
  const [planFilter, setPlanFilter] = useState("");
  const [regDate, setRegDate] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredRows = REGISTERED_USERS_LIST.filter((user) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      user.name.toLowerCase().includes(q) ||
      user.id.toLowerCase().includes(q) ||
      user.mobile.toLowerCase().includes(q);
    const matchesStatus = !accountStatus || user.status === accountStatus;
    const matchesPlan = !planFilter || user.plan === planFilter;
    return matchesSearch && matchesStatus && matchesPlan;
  });

  function handleReset() {
    setSearch("");
    setAccountStatus("");
    setPlanFilter("");
    setRegDate(null);
    setCurrentPage(1);
  }

  const columns = [
    {
      key: "sno",
      label: "S.No.",
      render: (_, index) => String(index + 1).padStart(2, "0"),
    },
    { key: "id", label: "User ID" },
    {
      key: "user",
      label: "User Details",
      render: (row) => (
        <UserCell avatar={row.avatar} name={row.name} subtext={row.email} />
      ),
    },
    { key: "mobile", label: "Mobile" },
    { key: "referredBy", label: "Referred By" },
    { key: "plan", label: "Plan" },
    { key: "expiry", label: "Expiry" },
    {
      key: "wallet",
      label: "Wallet",
      render: (row) => formatCurrency(row.wallet),
    },
    { key: "registered", label: "Registered" },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (row) => <Badge status={row.status} />,
    },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <Button size="sm" onClick={() => navigate(`/users/${row.id}`)}>
          View Details
        </Button>
      ),
    },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title={USER_MANAGEMENT_TITLE} />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {USER_MANAGEMENT_STATS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Users;
          return (
            <StatCard
              key={item.id}
              icon={<IconComponent size={34} strokeWidth={1.7} />}
              label={item.label}
              value={formatNumber(item.value)}
              tone={item.tone}
            />
          );
        })}
      </motion.div>

      <Card title="Registered Users">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, mobile or ID"
            className="w-full sm:w-[270px]"
          />
          <Select
            value={accountStatus}
            onChange={(e) => setAccountStatus(e.target.value)}
            options={ACCOUNT_STATUS_OPTIONS}
            placeholder="Account Status"
            className="w-full sm:w-[160px]"
          />
          <Select
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
            options={PLAN_STATUS_OPTIONS}
            placeholder="Subscription Status"
            className="w-full sm:w-[180px]"
          />
          <Calender
            mode="single"
            value={regDate}
            onChange={setRegDate}
            placeholder="Registration Date"
          />
        </FilterBar>

        <Table
          columns={columns}
          rows={filteredRows}
          onRowClick={(row) => navigate(`/users/${row.id}`)}
        />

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
