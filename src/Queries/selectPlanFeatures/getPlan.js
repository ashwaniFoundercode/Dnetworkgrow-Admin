import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getPlans = async (params = {}) => {
  const response = await axiosClient.get(apis.ADDPLAN, { params });
  return response.data || {};
};
