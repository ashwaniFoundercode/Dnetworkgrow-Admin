// Data for User Management page
import { USERS_DATA } from "../shared/usersData";

export const USER_MANAGEMENT_TITLE = "User Management";

export const USER_MANAGEMENT_STATS = [
  { id: "total-users", label: "Total Users", value: 12540, icon: "Users", tone: "primary" },
  { id: "active-users", label: "Active Users", value: 12420, icon: "CalendarCheck", tone: "primary" },
  { id: "blocked-users", label: "Blocked Users", value: 120, icon: "Lock", tone: "primary" },
  { id: "today-reg", label: "Today's Registrations", value: 125, icon: "UserPlus", tone: "primary" },
];

export const ACCOUNT_STATUS_OPTIONS = ["Active", "Blocked"];
export const PLAN_STATUS_OPTIONS = ["Basic", "Pro", "Advance"];

export const REGISTERED_USERS_LIST = USERS_DATA.slice(0, 8);
