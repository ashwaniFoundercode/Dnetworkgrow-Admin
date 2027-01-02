import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const addBanner = async (formData) => {
  const response = await axiosClient.post(apis.BANNERS, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data || {};
};
