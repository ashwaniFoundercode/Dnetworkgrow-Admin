import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const verifyOTP = async (payload) => {
  const response = await axiosClient.post(apis.VERIFY_PASSWORD, payload);
  const data = response.data || {};
  if (!data?.resetToken) {
    throw new Error(data?.message || "Verification failed: missing reset token.");
  }
  return data;
};
