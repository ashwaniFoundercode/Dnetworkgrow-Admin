// Data for Referral Commission Settings page
import { PLANS_DATA } from "../shared/plansData";

export const INITIAL_COMMISSION_SETTINGS = {
  referralEnabled: true,
  commissionType: "fixed",
  applicableOn: {
    newSubscription: true,
    renewal: false,
    upgrade: false,
  },
};

export const INITIAL_PLAN_COMMISSIONS = PLANS_DATA;
