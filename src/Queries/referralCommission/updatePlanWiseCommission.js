import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const updatePlanWiseCommission = async (durationId, payload) => {
  const response = await axiosClient.put(
    `${apis.PLANWISECOMMISSION}/${durationId}`,
    payload
  );
  return response.data || {};
};
