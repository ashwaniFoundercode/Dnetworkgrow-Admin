import axios from "axios";
import apis from "../apis/apis";
import { STORAGE_KEYS } from "../data/commonData/CommonData";

const axiosClient = axios.create({
  baseURL: apis.BASEURL,
  withCredentials: false,
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically send the login token with every request
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.authToken);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      const requestPath = (config.url || "").split("?")[0].replace(/\/+$/, "");
      const isLoginRequest = requestPath.endsWith(apis.LOGIN);

      if (!isLoginRequest) {
        return Promise.reject(
          new Error("Missing bearer token. Sign in before making authenticated API requests.")
        );
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosClient;
