// Configuration for User Management page (values come from GET /admin/users)
export const USER_MANAGEMENT_TITLE = "User Management";

export const USER_MANAGEMENT_STATS = [
  { id: "total-users", key: "totalUsers", label: "Total Users", value: "", icon: "Users", tone: "primary" },
  { id: "active-users", key: "activeUsers", label: "Active Users", value: "", icon: "CalendarCheck", tone: "primary" },
  { id: "blocked-users", key: "blockedUsers", label: "Blocked Users", value: "", icon: "Lock", tone: "primary" },
  { id: "today-reg", key: "todayRegistrations", label: "Today's Registrations", value: "", icon: "UserPlus", tone: "primary" },
];

export const ACCOUNT_STATUS_OPTIONS = ["Active", "Blocked"];
export const PLAN_STATUS_OPTIONS = ["Silver", "Gold", "Platinum", "Basic", "Pro", "Advance"];

export const REGISTERED_USERS_LIST = [];
