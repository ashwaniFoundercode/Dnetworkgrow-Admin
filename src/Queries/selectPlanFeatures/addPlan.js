import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const createPlan = async (payload) => {
  const response = await axiosClient.post(apis.ADDPLAN, payload);
  return response.data;
};
