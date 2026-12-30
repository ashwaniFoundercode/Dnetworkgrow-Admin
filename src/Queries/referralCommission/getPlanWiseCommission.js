import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getPlanWiseCommission = async (params = {}) => {
  const response = await axiosClient.get(apis.PLANWISECOMMISSION, { params });
  return response.data || {};
};
