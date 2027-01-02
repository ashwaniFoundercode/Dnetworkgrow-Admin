import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getAllUsers = async (params = {}) => {
  const response = await axiosClient.get(apis.USERS, { params });
  return response.data || {};
};
