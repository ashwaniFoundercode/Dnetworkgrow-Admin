import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

const normalizeCounts = (record, keys, section) => {
  const normalized = { ...record };
  for (const key of keys) {
    const value = Number(record[key]);
    if (record[key] === null || record[key] === undefined || !Number.isFinite(value)) {
      throw new Error(`The dashboard API returned an invalid ${section}.${key} value.`);
    }
    normalized[key] = value;
  }
  return normalized;
};


export const getDashboard = async () => {
  const response = await axiosClient.get(apis.DASHBOARD);
  const dashboard = response.data;

  if (
    !isRecord(dashboard) ||
    !isRecord(dashboard.stats) ||
    !isRecord(dashboard.needs_attention) ||
    !Array.isArray(dashboard.recent_enquiries) ||
    !Array.isArray(dashboard.recent_registrations) ||
    !Array.isArray(dashboard.upcoming_events)
  ) {
    throw new Error("The dashboard API returned an invalid response.");
  }

  return {
    ...dashboard,
    stats: normalizeCounts(
      dashboard.stats,
      [
        "programmes",
        "active_events",
        "events_this_month",
        "new_enquiries",
        "total_enquiries",
        "registrations",
        "successful_payments",
        "pending_payments",
        "failed_payments",
      ],
      "stats"
    ),
    needs_attention: normalizeCounts(
      dashboard.needs_attention,
      [
        "new_enquiries",
        "pending_registrations",
        "payment_proofs_submitted",
        "failed_payments",
        "events_next_7_days",
      ],
      "needs_attention"
    ),
  };
};