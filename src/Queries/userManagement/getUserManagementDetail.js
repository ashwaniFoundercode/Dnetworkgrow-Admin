import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getUserManagementDetail = async (userId) => {
  const response = await axiosClient.get(`${apis.USERS}/${userId}`);
  return response.data || {};
};
