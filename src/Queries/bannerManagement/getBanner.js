import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getBanners = async (params = {}) => {
  const response = await axiosClient.get(apis.BANNERS, { params });
  return response.data || {};
};
