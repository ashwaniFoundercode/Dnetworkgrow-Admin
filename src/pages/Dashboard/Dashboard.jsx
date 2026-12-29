// Dashboard Overview page with 12 stat cards and 3 charts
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
import PageHeader from "../../component/reusableComponent/pageHeader";
import StatCard from "../../component/reusableComponent/statCard";
import ChartCard from "../../component/reusableComponent/chartCard";
import LineChart from "../../component/reusableComponent/lineChart";
import BarChart from "../../component/reusableComponent/barChart";
import DonutChart from "../../component/reusableComponent/donutChart";
import { formatCurrency, formatNumber } from "../../component/reusableComponent/format";
import {
  DASHBOARD_STATS,
  DASHBOARD_TITLE,
  REVENUE_OVERVIEW_DATA,
  SUBSCRIPTION_DISTRIBUTION_DATA,
  USER_GROWTH_DATA,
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

export default function Dashboard() {
  return (
    <PageTransition className="space-y-3.5">
      <PageHeader title={DASHBOARD_TITLE} />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {DASHBOARD_STATS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Users;
          const formattedValue =
            item.type === "currency"
              ? formatCurrency(item.value)
              : formatNumber(item.value);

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
            data={REVENUE_OVERVIEW_DATA}
            xKey="month"
            yKey="revenue"
            yTicks={[0, 2.5, 5, 7.5, 10, 12.5, 15]}
            yTickFormatter={(v) => (v === 0 ? "₹0" : `₹${v}L`)}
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
                Active Users
              </span>
            </div>
          }
        >
          <BarChart
            data={USER_GROWTH_DATA}
            xKey="month"
            yTicks={[0, 500, 1000, 1500, 2000, 2500]}
            bars={[
              { dataKey: "newUsers", name: "New Users", color: "#0047e1" },
              { dataKey: "activeUsers", name: "Active Users", color: "#ff8a1f" },
            ]}
            height={210}
          />
        </ChartCard>

        <ChartCard
          title="Subscription Distribution"
          legend={
            <div className="flex items-center justify-center gap-4 text-[12px] text-heading">
              {SUBSCRIPTION_DISTRIBUTION_DATA.map((item) => (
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
            data={SUBSCRIPTION_DISTRIBUTION_DATA}
            centerText="8,450"
            height={210}
          />
        </ChartCard>
      </div>
    </PageTransition>
  );
}
