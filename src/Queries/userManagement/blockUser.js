import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const blockUser = async (userId, isBlocked) => {
  const response = await axiosClient.patch(`${apis.USERS}/${userId}/block`, {
    isBlocked: Boolean(isBlocked),
  });
  return response.data || {};
};
