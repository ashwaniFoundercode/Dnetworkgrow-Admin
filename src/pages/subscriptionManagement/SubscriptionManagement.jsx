// Subscription Management page with 4 stat cards, filters, and Subscription List table
import { useState } from "react";
import { motion } from "motion/react";
import { BellRing, CalendarCheck, CalendarX, Layers } from "lucide-react";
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
  SUBSCRIPTIONS_LIST,
  SUBSCRIPTION_PLAN_OPTIONS,
  SUBSCRIPTION_STATS,
  SUBSCRIPTION_STATUS_OPTIONS,
} from "../../data/subscriptionManagement/subscriptionManagementData";

const ICON_MAP = { Layers, CalendarCheck, CalendarX, BellRing };

export default function SubscriptionManagement() {
  const [search, setSearch] = useState("");
  const [plan, setPlan] = useState("");
  const [status, setStatus] = useState("");
  const [purchaseDate, setPurchaseDate] = useState(null);
  const [expiryDate, setExpiryDate] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = SUBSCRIPTIONS_LIST.filter((row) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      row.id.toLowerCase().includes(q) ||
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
    setPurchaseDate(null);
    setExpiryDate(null);
    setCurrentPage(1);
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    { key: "id", label: "Subscription ID" },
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
    { key: "validity", label: "Validity" },
    { key: "activation", label: "Activation" },
    { key: "expiry", label: "Expiry" },
    { key: "daysLeft", label: "Days Left", align: "center" },
    { key: "status", label: "Status", align: "center", render: (row) => <Badge status={row.status} /> },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title="Subscription Management" />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {SUBSCRIPTION_STATS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Layers;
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

      <Card title="Subscription List">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, mobile or ID"
            className="w-full sm:w-[240px]"
          />
          <Select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            options={SUBSCRIPTION_PLAN_OPTIONS}
            placeholder="Plan"
            className="w-full sm:w-[130px]"
          />
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={SUBSCRIPTION_STATUS_OPTIONS}
            placeholder="Status"
            className="w-full sm:w-[140px]"
          />
          <Calender
            mode="single"
            value={purchaseDate}
            onChange={setPurchaseDate}
            placeholder="Purchase Date"
          />
          <Calender
            mode="single"
            value={expiryDate}
            onChange={setExpiryDate}
            placeholder="Expiry Date"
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
