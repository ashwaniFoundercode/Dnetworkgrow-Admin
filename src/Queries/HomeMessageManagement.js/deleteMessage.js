import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const deleteHomeMessage = async (homePopupId) => {
  const response = await axiosClient.delete(`${apis.HOME_POPUPS}/${homePopupId}`);
  return response.data || {};
};
