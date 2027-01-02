import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const updatePage = async (pageSlug, payload) => {
  const response = await axiosClient.put(`${apis.PAGES}/${pageSlug}`, payload);
  return response.data;
};
