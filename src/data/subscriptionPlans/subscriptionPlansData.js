// Data for Subscription Plans page
import { PLANS_DATA } from "../shared/plansData";

export const SUBSCRIPTION_PLANS_STATS = [
  { id: "total-plans", label: "Total Plans", value: 6, icon: "Layers", tone: "primary" },
  { id: "active-plans", label: "Active Plans", value: 5, icon: "CheckCircle2", tone: "primary" },
  { id: "inactive-plans", label: "Inactive Plans", value: 1, icon: "PauseCircle", tone: "secondary" },
  { id: "active-subs", label: "Active Subscribers", value: 8450, icon: "Users", tone: "primary" },
];

export const VALIDITY_OPTIONS = [
  { label: "7 Days", value: "7" },
  { label: "30 Days", value: "30" },
  { label: "90 Days", value: "90" },
  { label: "365 Days", value: "365" },
];

export const PLAN_STATUS_OPTIONS = ["Active", "Inactive"];

export const INITIAL_PLANS = PLANS_DATA;
