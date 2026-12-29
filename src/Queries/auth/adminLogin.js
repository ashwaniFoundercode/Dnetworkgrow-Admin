import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const adminLogin = async (credentials) => {
  const response = await axiosClient.post(apis.LOGIN, credentials);
  const loginData = response.data;

  if (!loginData?.token) {
    throw new Error(loginData?.message || "Login response did not include an authentication token.");
  }

  return loginData;
};