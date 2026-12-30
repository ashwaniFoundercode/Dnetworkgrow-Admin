// Reports & Analytics page with date range, export buttons, 8 stat cards, 3 charts, and Date-Wise Report table
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDownToLine,
  CalendarX,
  Coins,
  FileSpreadsheet,
  FileText,
  Hourglass,
  Layers,
  Percent,
  UserPlus,
  Users,
} from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Calender from "../../component/reusableComponent/calender/calender";
import Button from "../../component/reusableComponent/Button";
import StatCard from "../../component/reusableComponent/StatCard";
import ChartCard from "../../component/reusableComponent/chartCard";
import LineChart from "../../component/reusableComponent/lineChart";
import BarChart from "../../component/reusableComponent/barChart";
import Card from "../../component/reusableComponent/card";
import Table from "../../component/reusableComponent/table";
import Pagination from "../../component/reusableComponent/Pagination";
import { formatCurrency, formatNumber } from "../../component/reusableComponent/format";
import {
  DATE_WISE_REPORT_ROWS,
  REPORTS_STATS,
  REVENUE_GROWTH_DATA,
  SUBSCRIPTION_SALES_DATA,
  USER_REGISTRATIONS_DATA,
} from "../../data/reports/reportsData";

const ICON_MAP = {
  Users,
  UserPlus,
  Layers,
  CalendarX,
  Coins,
  Percent,
  ArrowDownToLine,
  Hourglass,
};

export default function Reports() {
  const [dateRange, setDateRange] = useState("01 Dec - 28 Dec 2026");
  const [currentPage, setCurrentPage] = useState(1);

  const columns = [
    { key: "date", label: "Date" },
    { key: "newUsers", label: "New Users" },
    { key: "plansSold", label: "Plans Sold" },
    { key: "revenue", label: "Revenue", render: (row) => formatCurrency(row.revenue) },
    { key: "referrals", label: "Referrals" },
    { key: "commission", label: "Commission", render: (row) => formatCurrency(row.commission) },
    { key: "withdrawals", label: "Withdrawals", render: (row) => formatCurrency(row.withdrawals) },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader
        title="Reports & Analytics"
        rightContent={
          <div className="flex flex-wrap items-center gap-2.5">
            <Calender
              mode="range"
              value={dateRange}
              onChange={setDateRange}
              placeholder="01 Dec - 28 Dec 2026"
            />
            <Button variant="successOutline" icon={<FileSpreadsheet size={15} />}>
              Export Excel
            </Button>
            <Button variant="dangerOutline" icon={<FileText size={15} />}>
              Export PDF
            </Button>
          </div>
        }
      />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {REPORTS_STATS.map((item) => {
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        <ChartCard title="Revenue Growth">
          <LineChart
            data={REVENUE_GROWTH_DATA}
            xKey="date"
            yKey="value"
            yTicks={[0, 2.5, 5, 7.5, 10, 12.5, 15]}
            yTickFormatter={(v) => (v === 0 ? "₹0" : `₹${v}L`)}
            height={210}
          />
        </ChartCard>

        <ChartCard
          title="Subscription Sales"
          legend={
            <div className="flex items-center justify-center gap-4 text-[12px] text-heading">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-[3px] bg-primary" /> Basic
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-[3px] bg-secondary" /> Pro
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-[3px] bg-sky" /> Advance
              </span>
            </div>
          }
        >
          <BarChart
            data={SUBSCRIPTION_SALES_DATA}
            xKey="date"
            yTicks={[0, 500, 1000, 1500, 2000, 2500]}
            bars={[
              { dataKey: "basic", name: "Basic", color: "#0047e1" },
              { dataKey: "pro", name: "Pro", color: "#ff8a1f" },
              { dataKey: "advance", name: "Advance", color: "#8cc4ff" },
            ]}
            height={190}
          />
        </ChartCard>

        <ChartCard title="User Registrations">
          <LineChart
            data={USER_REGISTRATIONS_DATA}
            xKey="date"
            yKey="users"
            yTicks={[0, 25, 50, 75, 100, 125, 150]}
            height={210}
          />
        </ChartCard>
      </div>

      <Card title="Date-Wise Report">
        <Table columns={columns} rows={DATE_WISE_REPORT_ROWS} />
        <Pagination
          currentPage={currentPage}
          totalPages={5}
          onPageChange={setCurrentPage}
          showingText="Showing 1–3 of 28"
        />
      </Card>
    </PageTransition>
  );
}
