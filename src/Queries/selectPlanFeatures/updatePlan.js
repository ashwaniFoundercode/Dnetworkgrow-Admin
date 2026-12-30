import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const updatePlan = async (id, payload) => {
  const response = await axiosClient.put(`${apis.ADDPLAN}/${id}`, payload);
  return response.data;
};
