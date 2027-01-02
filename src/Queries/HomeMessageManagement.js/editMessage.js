import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const editHomeMessage = async (homePopupId, formData) => {
  const response = await axiosClient.put(`${apis.HOME_POPUPS}/${homePopupId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data || {};
};
