// Dashboard Page: Summary and recent records from the dashboard API.
import { useQuery } from "@tanstack/react-query";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Button from "../../component/reusableComponent/Button";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import StatsGrid from "../../component/Dashboard/StatsGrid";
import NeedsAttention from "../../component/Dashboard/NeedsAttention";
import QuickActions from "../../component/Dashboard/QuickActions";
import RecentEnquiries from "../../component/Dashboard/RecentEnquiries";
import RecentRegistrations from "../../component/Dashboard/RecentRegistrations";
import UpcomingEvents from "../../component/Dashboard/UpcomingEvents";
import { getDashboard } from "../../Queries/dashboard/getDashboard";
import ROUTER from "../../constants/router";
import setTitle from "../../utils/SetTitle";
import {
  dashboardHeroData,
  quickActions,
  recentListsData,
  statCards,
} from "../../data/dashboard/dashboardData/DashboardData";

const Dashboard = () => {
  setTitle("Dashboard");

  const dashboardQuery = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  });

  if (dashboardQuery.isLoading) {
    return (
      <>
        <PageHeader {...dashboardHeroData} />
        <div className="flex min-h-72 items-center justify-center">
          <LoadingSpinner
            show
            size="lg"
            text="Loading dashboard"
            subText="Fetching the latest admin overview"
          />
        </div>
      </>
    );
  }

  if (dashboardQuery.isError) {
    return (
      <>
        <PageHeader {...dashboardHeroData} />
        <div className="rounded-2xl border border-danger/20 bg-white p-6 text-center" role="alert">
          <p className="text-sm text-danger">
            {dashboardQuery.error.message || "Could not load dashboard data."}
          </p>
          <Button
            label="Try again"
            icon="RefreshCw"
            className="mt-4"
            onClick={() => dashboardQuery.refetch()}
          />
        </div>
      </>
    );
  }

  const dashboard = dashboardQuery.data;
  const needsAttentionItems = [
    {
      label: "New enquiries",
      value: dashboard.needs_attention.new_enquiries,
      icon: "MessageSquare",
      link: `${ROUTER.ENQUIRIES}?status=new`,
    },
    {
      label: "Pending registrations",
      value: dashboard.needs_attention.pending_registrations,
      icon: "ClipboardCheck",
      link: `${ROUTER.REGISTRATIONS}?status=pending`,
    },
    {
      label: "Payment proofs to verify",
      value: dashboard.needs_attention.payment_proofs_submitted,
      icon: "FileCheck2",
      link: `${ROUTER.REGISTRATIONS}?payment_status=proof_submitted`,
    },
    {
      label: "Failed payments",
      value: dashboard.needs_attention.failed_payments,
      icon: "CircleX",
      link: `${ROUTER.REGISTRATIONS}?payment_status=failed`,
    },
    {
      label: "Events in the next 7 days",
      value: dashboard.needs_attention.events_next_7_days,
      icon: "CalendarDays",
      link: ROUTER.EVENTS,
    },
  ];

  return (
    <>
      <PageHeader {...dashboardHeroData} />
      <StatsGrid cards={statCards} counts={dashboard.stats} />
      <div className="mt-6 space-y-6">
        <NeedsAttention items={needsAttentionItems} />
        <QuickActions actions={quickActions} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <RecentEnquiries
          data={recentListsData.enquiries}
          items={dashboard.recent_enquiries}
        />
        <RecentRegistrations
          data={recentListsData.registrations}
          items={dashboard.recent_registrations}
        />
        <UpcomingEvents
          data={recentListsData.events}
          items={dashboard.upcoming_events}
        />
      </div>
    </>
  );
};

export default Dashboard;
