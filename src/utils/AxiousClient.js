import axios from "axios";
import apis from "../apis/apis";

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
    const token = localStorage.getItem("authToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      const requestPath = (config.url || "").split("?")[0].replace(/\/+$/, "");
      const publicPaths = [
        apis.LOGIN,
        apis.FORGET_PASSWORD,
        apis.VERIFY_PASSWORD,
        apis.RESET_PASSWORD,
      ];
      const isPublicRequest = publicPaths.some((p) => p && requestPath.endsWith(p));

      if (!isPublicRequest) {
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
