import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const changePassword = async (payload) => {
  const response = await axiosClient.post(apis.CHANGE_PASSWORD, payload);
  return response.data || {};
};
