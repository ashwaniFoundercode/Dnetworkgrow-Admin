import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const resetPassword = async (payload) => {
  const response = await axiosClient.post(apis.RESET_PASSWORD, payload);
  return response.data || {};
};
