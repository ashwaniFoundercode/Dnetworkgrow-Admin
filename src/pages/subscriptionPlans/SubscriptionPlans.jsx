// Subscription Plans page with 4 stat cards, filters, and Plan List table
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { CheckCircle2, Layers, PauseCircle, Pencil, Plus, Users } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Button from "../../component/reusableComponent/Button";
import StatCard from "../../component/reusableComponent/StatCard";
import Card from "../../component/reusableComponent/card";
import FilterBar from "../../component/reusableComponent/FilterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
import Table from "../../component/reusableComponent/table";
import Badge from "../../component/reusableComponent/badge";
import Pagination from "../../component/reusableComponent/Pagination";
import { formatCurrency, formatNumber } from "../../component/reusableComponent/format";
import { ROUTES } from "../../data/shared/appData";
import {
  INITIAL_PLANS,
  PLAN_STATUS_OPTIONS,
  SUBSCRIPTION_PLANS_STATS,
  VALIDITY_OPTIONS,
} from "../../data/subscriptionPlans/subscriptionPlansData";

const ICON_MAP = { Layers, CheckCircle2, PauseCircle, Users };

export default function SubscriptionPlans() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [validity, setValidity] = useState("");
  const [status, setStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPlans = INITIAL_PLANS.filter((plan) => {
    const q = search.trim().toLowerCase();
    const matchesSearch = !q || plan.name.toLowerCase().includes(q);
    const matchesValidity = !validity || String(plan.validity) === validity;
    const matchesStatus = !status || plan.status === status;
    return matchesSearch && matchesValidity && matchesStatus;
  });

  function handleReset() {
    setSearch("");
    setValidity("");
    setStatus("");
    setCurrentPage(1);
  }

  const columns = [
    { key: "name", label: "Plan Name", render: (row) => <span className="font-semibold">{row.name}</span> },
    { key: "price", label: "Price", render: (row) => formatCurrency(row.price) },
    { key: "validity", label: "Validity", render: (row) => `${row.validity} Days` },
    { key: "subscribers", label: "Subscribers", render: (row) => formatNumber(row.subscribers) },
    { key: "status", label: "Status", align: "center", render: (row) => <Badge status={row.status} /> },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <Button
          size="sm"
          icon={<Pencil size={13} />}
          onClick={() => navigate(`/plans/${row.id}/edit`)}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader
        title="Subscription Plans"
        rightContent={
          <Button icon={<Plus size={16} />} onClick={() => navigate(ROUTES.ADD_PLAN)}>
            Add New Plan
          </Button>
        }
      />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {SUBSCRIPTION_PLANS_STATS.map((item) => {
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

      <Card title="Plan List">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by plan name"
            className="w-full sm:w-[270px]"
          />
          <Select
            value={validity}
            onChange={(e) => setValidity(e.target.value)}
            options={VALIDITY_OPTIONS}
            placeholder="Validity"
            className="w-full sm:w-[160px]"
          />
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={PLAN_STATUS_OPTIONS}
            placeholder="Status"
            className="w-full sm:w-[150px]"
          />
        </FilterBar>

        <Table columns={columns} rows={filteredPlans} />

        <Pagination
          currentPage={currentPage}
          totalPages={1}
          onPageChange={setCurrentPage}
          showingText={`Showing 1–${filteredPlans.length} of ${filteredPlans.length} plans`}
        />
      </Card>
    </PageTransition>
  );
}
