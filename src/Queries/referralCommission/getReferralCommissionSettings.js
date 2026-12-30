import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getReferralCommissionSettings = async () => {
  const response = await axiosClient.get(apis.REFERRALCOMMISSIONSETTINGS);
  return response.data || {};
};
