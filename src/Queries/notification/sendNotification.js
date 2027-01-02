import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const sendNotification = async (payload) => {
  const response = await axiosClient.post(apis.NOTIFICATIONS, payload);
  return response.data || {};
};
