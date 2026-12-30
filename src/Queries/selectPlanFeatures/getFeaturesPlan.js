import apis from "../../apis/apis.js";
import axiosClient from "../../utils/AxiousClient.js";

export const getFeaturePlan = async () => {
    const response = await axiosClient.get(apis?.SELECTPLANFEATURES);
    return Array.isArray(response.data) ? response.data : [];
};
