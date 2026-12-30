import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const sendForgotPasswordOtp = async (payload) => {
  const response = await axiosClient.post(apis.FORGET_PASSWORD, payload);
  return response.data || {};
};
