// User Management page with 4 stat cards, filters, and Registered Users table
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { CalendarCheck, Lock, UserPlus, Users } from "lucide-react";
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
import Button from "../../component/reusableComponent/Button";
import Pagination from "../../component/reusableComponent/Pagination";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import { formatCurrency, formatNumber } from "../../component/reusableComponent/format";
import { showErrorToast } from "../../component/reusableComponent/toastMessage/toast";
import { getAllUsers } from "../../Queries/userManagement/getUserManagement";
import {
  ACCOUNT_STATUS_OPTIONS,
  PLAN_STATUS_OPTIONS,
  REGISTERED_USERS_LIST,
  USER_MANAGEMENT_STATS,
  USER_MANAGEMENT_TITLE,
} from "../../data/userManagement/userManagementData";

const ICON_MAP = { Users, CalendarCheck, Lock, UserPlus };

function formatDateDisplay(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function UserManagement() {
  const navigate = useNavigate();
  const [users, setUsers] = useState(REGISTERED_USERS_LIST);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [accountStatus, setAccountStatus] = useState("");
  const [planFilter, setPlanFilter] = useState("");
  const [regDate, setRegDate] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    async function loadUsers() {
      setLoading(true);
      try {
        const params = {
          page: currentPage,
          limit: rowsPerPage,
          ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
          ...(accountStatus ? { status: accountStatus.toLowerCase() } : {}),
        };
        const res = await getAllUsers(params);
        if (!active) return;
        const list = Array.isArray(res?.data) ? res.data : [];
        setUsers(
          list.map((u) => ({
            id: String(u.id),
            name: u.name || "",
            mobile: u.mobile || "",
            email: u.email || "",
            avatar: u.profilePhotoUrl || "",
            plan: u.planName || "",
            expiryDate: formatDateDisplay(u.expiryDate),
            walletBalance: u.walletBalance ?? 0,
            status: u.is_blocked ? "Blocked" : "Active",
            regDate: formatDateDisplay(u.registeredAt),
            raw: u,
          }))
        );
        setSummary(res?.summary || {});
        const apiTotalPages = Math.max(1, Number(res?.pagination?.totalPages) || 1);
        setTotalPages(apiTotalPages);
        if (currentPage > apiTotalPages) setCurrentPage(apiTotalPages);
      } catch (err) {
        if (active) {
          showErrorToast(err.response?.data?.message || err.message || "Failed to load users");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadUsers();
    return () => {
      active = false;
    };
  }, [currentPage, rowsPerPage, debouncedSearch, accountStatus]);

  const filteredRows = users.filter((user) => {
    const matchesPlan =
      !planFilter || (user.plan || "").toLowerCase() === planFilter.toLowerCase();
    const matchesDate =
      !regDate || user.regDate === formatDateDisplay(regDate);
    return matchesPlan && matchesDate;
  });

  function handleReset() {
    setSearch("");
    setDebouncedSearch("");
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
            disablePast={false}
          />
        </FilterBar>

        {loading ? (
          <div className="min-h-[45vh] flex items-center justify-center">
            <LoadingSpinner show={true} size="lg" text="Loading Users..." />
          </div>
        ) : (
          <Table
            columns={columns}
            rows={filteredRows}
            onRowClick={(row) => navigate(`/users/${row.id}`, { state: { user: row.raw } })}
          />
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)))}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(val) => {
            setRowsPerPage(val);
            setCurrentPage(1);
          }}
        />
      </Card>
    </PageTransition>
  );
}
