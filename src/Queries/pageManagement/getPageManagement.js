import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getPages = async () => {
  const response = await axiosClient.get(apis.PAGES);
  return Array.isArray(response.data) ? response.data : [];
};
