import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const saveReferralCommissionSettings = async (payload) => {
  const response = await axiosClient.put(apis.REFERRALCOMMISSIONSETTINGS, payload);
  return response.data || {};
};
