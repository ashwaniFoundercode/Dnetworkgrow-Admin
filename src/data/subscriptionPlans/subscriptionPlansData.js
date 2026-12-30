// Configuration for Subscription Plans page (values come from GET /admin/plans)
export const SUBSCRIPTION_PLANS_STAT_CONFIG = [
  { id: "total-plans", key: "totalPlans", label: "Total Plans", icon: "Layers", tone: "primary" },
  { id: "active-plans", key: "activePlans", label: "Active Plans", icon: "CheckCircle2", tone: "primary" },
  { id: "inactive-plans", key: "inactivePlans", label: "Inactive Plans", icon: "PauseCircle", tone: "secondary" },
  { id: "active-subs", key: "activeSubscribers", label: "Active Subscribers", icon: "Users", tone: "primary" },
];

export const VALIDITY_OPTIONS = [
  { label: "7 Days", value: "7" },
  { label: "30 Days", value: "30" },
  { label: "90 Days", value: "90" },
  { label: "180 Days", value: "180" },
  { label: "365 Days", value: "365" },
];

export const PLAN_STATUS_OPTIONS = ["Active", "Inactive"];
