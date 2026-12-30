// Subscription Plans page with 4 stat cards, filters, and Plan List table powered by live API
import { useEffect, useState } from "react";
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
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import { formatCurrency, formatNumber } from "../../component/reusableComponent/format";
import { showErrorToast } from "../../component/reusableComponent/toastMessage/toast";
import { ROUTES } from "../../data/shared/appData";
import { getPlans } from "../../Queries/selectPlanFeatures/getPlan";
import {
  PLAN_STATUS_OPTIONS,
  SUBSCRIPTION_PLANS_STAT_CONFIG,
  VALIDITY_OPTIONS,
} from "../../data/subscriptionPlans/subscriptionPlansData";

const ICON_MAP = { Layers, CheckCircle2, PauseCircle, Users };

export default function SubscriptionPlans() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [summary, setSummary] = useState({});
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [validity, setValidity] = useState("");
  const [status, setStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 5000);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    async function loadPlans() {
      setLoading(true);
      try {
        const params = {
          page: currentPage,
          limit,
          ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
          ...(validity ? { validity } : {}),
          ...(status ? { status: status.toLowerCase() } : {}),
        };
        const res = await getPlans(params);
        if (!active) return;
        setPlans(Array.isArray(res?.data) ? res.data : []);
        setSummary(res?.summary || {});
        const apiTotalPages = Math.max(1, Number(res?.pagination?.totalPages) || 1);
        setTotalPages(apiTotalPages);
        if (currentPage > apiTotalPages) {
          setCurrentPage(apiTotalPages);
        }
      } catch (err) {
        if (active) {
          showErrorToast(err.response?.data?.message || err.message || "Failed to load plans");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadPlans();
    return () => {
      active = false;
    };
  }, [currentPage, limit, debouncedSearch, validity, status]);

  const filteredPlans = plans.filter((plan) => {
    const q = search.trim().toLowerCase();
    const planName = (plan?.name || "").toLowerCase();
    const planStatus = plan?.isActive ? "Active" : "Inactive";
    const matchesSearch = !q || planName.includes(q);
    const matchesValidity = !validity || String(plan?.validityDays) === validity;
    const matchesStatus = !status || planStatus === status;
    return matchesSearch && matchesValidity && matchesStatus;
  });

  function handleReset() {
    setSearch("");
    setDebouncedSearch("");
    setValidity("");
    setStatus("");
    setCurrentPage(1);
  }

  const columns = [
    {
      key: "name",
      label: "Plan Name",
      render: (row) => <span className="font-semibold">{row?.name || ""}</span>,
    },
    {
      key: "price",
      label: "Price",
      render: (row) =>
        row?.price !== undefined && row?.price !== null ? formatCurrency(Number(row.price)) : "",
    },
    {
      key: "validity",
      label: "Validity",
      render: (row) => (row?.validityDays ? `${row.validityDays} Days` : ""),
    },
    {
      key: "subscribers",
      label: "Subscribers",
      render: (row) =>
        row?.activeSubscribers !== undefined && row?.activeSubscribers !== null
          ? formatNumber(row.activeSubscribers)
          : "",
    },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (row) => <Badge status={row?.isActive ? "Active" : "Inactive"} />,
    },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <Button
          size="sm"
          icon={<Pencil size={13} />}
          onClick={() => navigate(`/plans/${row.id}/edit`, { state: { plan: row } })}
        >
          Edit
        </Button>
      ),
    },
  ];

  if (loading) {
    return (
      <PageTransition className="min-h-[65vh] flex items-center justify-center">
        <LoadingSpinner show={true} size="lg" text="Loading Plans..." />
      </PageTransition>
    );
  }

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
        {SUBSCRIPTION_PLANS_STAT_CONFIG.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Layers;
          const rawValue = summary?.[item.key];
          const formattedValue =
            rawValue === undefined || rawValue === null ? "" : formatNumber(rawValue);

          return (
            <StatCard
              key={item.id}
              icon={<IconComponent size={34} strokeWidth={1.7} />}
              label={item.label}
              value={formattedValue}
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
            placeholder="Search plan name"
            className="w-full sm:w-[240px]"
          />
          <Select
            value={validity}
            onChange={(e) => setValidity(e.target.value)}
            options={VALIDITY_OPTIONS}
            placeholder="Validity"
            className="w-full sm:w-[150px]"
          />
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={PLAN_STATUS_OPTIONS}
            placeholder="Status"
            className="w-full sm:w-[140px]"
          />
        </FilterBar>

        <Table columns={columns} rows={filteredPlans} />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)))}
          rowsPerPage={limit}
          onRowsPerPageChange={(val) => {
            setLimit(val);
            setCurrentPage(1);
          }}
        />
      </Card>
    </PageTransition>
  );
}
