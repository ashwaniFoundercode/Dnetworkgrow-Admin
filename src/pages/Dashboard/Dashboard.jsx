// Dashboard Overview page with 12 stat cards and 3 charts powered by live API
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDownToLine,
  CalendarCheck,
  CalendarX,
  Coins,
  FileText,
  HandCoins,
  Hourglass,
  Percent,
  Share2,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/PageHeader";
import StatCard from "../../component/reusableComponent/StatCard";
import ChartCard from "../../component/reusableComponent/chartCard";
import LineChart from "../../component/reusableComponent/lineChart";
import BarChart from "../../component/reusableComponent/barChart";
import DonutChart from "../../component/reusableComponent/donutChart";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import { formatCurrency, formatNumber } from "../../component/reusableComponent/format";
import { showErrorToast } from "../../component/reusableComponent/toastMessage/toast";
import { getDashboard } from "../../Queries/dashboard/getDashboard";
import {
  DASHBOARD_STAT_CONFIG,
  DASHBOARD_TITLE,
  DISTRIBUTION_COLORS,
} from "../../data/dashboard/dashboardData";

const ICON_MAP = {
  Users,
  UserPlus,
  CalendarCheck,
  CalendarX,
  Coins,
  HandCoins,
  Share2,
  Percent,
  Wallet,
  ArrowDownToLine,
  Hourglass,
  FileText,
};

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatMonth(monthStr) {
  if (!monthStr) return "";
  const parts = String(monthStr).split("-");
  const idx = Number(parts[1]) - 1;
  return MONTH_NAMES[idx] || monthStr;
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadDashboard() {
      setLoading(true);
      try {
        const res = await getDashboard();
        if (active) setData(res);
      } catch (err) {
        if (active) {
          showErrorToast(err.response?.data?.message || err.message || "Failed to load dashboard");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <PageTransition className="min-h-[65vh] flex items-center justify-center">
        <LoadingSpinner show={true} size="lg" text="Loading Dashboard..." />
      </PageTransition>
    );
  }

  const revenueData = (data?.revenueOverview || []).map((item) => ({
    month: formatMonth(item.month),
    revenue: item.revenue ?? 0,
  }));

  const userGrowthData = (data?.userGrowth || []).map((item) => ({
    month: formatMonth(item.month),
    newUsers: item.newUsers ?? 0,
    totalUsers: item.totalUsers ?? 0,
  }));

  const distributionData = (data?.subscriptionDistribution || []).map((item, idx) => ({
    name: item.planName || "",
    value: item.subscriptions ?? 0,
    percent: item.percentage ?? 0,
    color: DISTRIBUTION_COLORS[idx % DISTRIBUTION_COLORS.length],
  }));

  const activeSubsTotal =
    data?.activeSubscriptions !== undefined && data?.activeSubscriptions !== null
      ? formatNumber(data.activeSubscriptions)
      : "";

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title={DASHBOARD_TITLE} />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {DASHBOARD_STAT_CONFIG.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Users;
          const rawValue = data?.[item.key];
          const formattedValue =
            rawValue === undefined || rawValue === null
              ? ""
              : item.type === "currency"
              ? formatCurrency(rawValue)
              : formatNumber(rawValue);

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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        <ChartCard title="Revenue Overview">
          <LineChart
            data={revenueData}
            xKey="month"
            yKey="revenue"
            yTickFormatter={(v) => formatCurrency(v)}
            height={235}
          />
        </ChartCard>

        <ChartCard
          title="User Growth"
          legend={
            <div className="flex items-center justify-center gap-5 text-[12px] text-heading">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-[3px] bg-primary" />
                New Users
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-[3px] bg-secondary" />
                Total Users
              </span>
            </div>
          }
        >
          <BarChart
            data={userGrowthData}
            xKey="month"
            bars={[
              { dataKey: "newUsers", name: "New Users", color: "#0047e1" },
              { dataKey: "totalUsers", name: "Total Users", color: "#ff8a1f" },
            ]}
            height={210}
          />
        </ChartCard>

        <ChartCard
          title="Subscription Distribution"
          legend={
            <div className="flex flex-wrap items-center justify-center gap-4 text-[12px] text-heading">
              {distributionData.map((item) => (
                <span key={item.name} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-3 w-3 rounded-[3px]"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name} {item.percent}%
                </span>
              ))}
            </div>
          }
        >
          <DonutChart
            data={distributionData}
            centerText={activeSubsTotal}
            height={210}
          />
        </ChartCard>
      </div>
    </PageTransition>
  );
}
