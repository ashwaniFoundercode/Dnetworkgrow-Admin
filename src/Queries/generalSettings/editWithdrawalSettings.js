import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const editWithdrawalSettings = async (payload) => {
  const response = await axiosClient.put(apis.WITHDRAWAL_SETTINGS, payload);
  return response.data || {};
};
