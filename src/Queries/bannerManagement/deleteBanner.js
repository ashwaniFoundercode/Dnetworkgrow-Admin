import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const deleteBanner = async (bannerId) => {
  const response = await axiosClient.delete(`${apis.BANNERS}/${bannerId}`);
  return response.data || {};
};
