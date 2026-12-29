// Data for Send Notification page
import { USERS_DATA } from "../shared/usersData";

export const DEFAULT_NOTIFICATION = {
  title: "Subscription Reminder",
  message: "Your subscription expires soon. Renew your plan to continue using your business tools.",
  selectedIds: ["DNG1001", "DNG1002"],
};

export const NOTIFICATION_USERS = USERS_DATA.slice(0, 7);
