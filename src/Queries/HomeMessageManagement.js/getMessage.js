import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getHomeMessages = async (params = {}) => {
  const response = await axiosClient.get(apis.HOME_POPUPS, { params });
  return response.data || {};
};
