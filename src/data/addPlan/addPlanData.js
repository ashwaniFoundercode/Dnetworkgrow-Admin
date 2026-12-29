// Data for Add / Edit Plan page

export const PLAN_FEATURES_LIST = [
  "CRM & Prospect Management",
  "Follow-up Management",
  "Business Analytics",
  "Weekly Goal Management",
  "3-Month Goal Management",
  "PDF Presentation",
  "YouTube Presentation",
  "Lead Capture",
  "Refer & Earn",
  "Wallet & Withdrawal",
];

export const DEFAULT_PLAN_FORM = {
  name: "Growth",
  price: "799",
  validity: "30",
  description: "Track your prospects and goals.",
  popular: true,
  status: "Active",
  features: PLAN_FEATURES_LIST.slice(0, 7),
};
