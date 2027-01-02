import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getWithdrawalSettings = async () => {
  const response = await axiosClient.get(apis.WITHDRAWAL_SETTINGS);
  return response.data || {};
};
