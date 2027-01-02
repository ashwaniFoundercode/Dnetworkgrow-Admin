import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const addHomeMessage = async (formData) => {
  const response = await axiosClient.post(apis.HOME_POPUPS, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data || {};
};
