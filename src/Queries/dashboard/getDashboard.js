import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getDashboard = async () => {
  const response = await axiosClient.get(apis.DASHBOARD);
  return response.data || {};
};
