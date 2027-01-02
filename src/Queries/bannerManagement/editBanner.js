import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const editBanner = async (bannerId, formData) => {
  const response = await axiosClient.put(`${apis.BANNERS}/${bannerId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data || {};
};
