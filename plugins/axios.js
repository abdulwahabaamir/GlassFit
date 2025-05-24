import axios from "axios";
// import { useRedirect } from "~/composables/loginRedirect";

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  console.log(config);
  // const { redirectToLogin } = useRedirect();
  const API_VERSION = "1.0";
  // Create Axios instance
  const apiClient = axios.create({
    baseURL: config.public.baseURL,
    headers: {
      "Content-Type": "application/json",
    },
    timeout: 60000, // Set timeout to prevent hanging requests
  });

  console.log("API Base URL: ", config.public.baseURL);

  // Function to get token securely
  const getToken = (key) => localStorage.getItem(key);

  // Function to store token securely
  const setToken = (key, value) => {
    if (localStorage.getItem("rememberMe") === "true") {
      localStorage.setItem(key, value);
    } else {
      sessionStorage.setItem(key, value);
    }
  };

  // Function to remove tokens
  const clearTokens = () => {
    ["accessToken", "refreshToken"].forEach((key) => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    });
  };

  // Request Interceptor
  apiClient.interceptors.request.use(
    (config) => {
      const token = getToken("accessToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      // Append API version dynamically to query params

      return config;
    },
    (error) => {
      console.error("[Axios Request Error]", error);
      return Promise.reject(error);
    }
  );

  // Response Interceptor
  apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      if (error?.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const refreshToken = getToken("refreshToken");
          const accessToken = getToken("accessToken");

          if (!refreshToken) {
            clearTokens();
            // redirectToLogin();
            return Promise.reject(error);
          }

          const refreshResponse = await axios.post(
            `${config.public.baseURL}/auth/refresh-token`,
            { refreshToken, accessToken }
          );

          const newAccessToken = refreshResponse.data?.data?.token?.accessToken;
          const newRefreshToken =
            refreshResponse.data?.data?.token?.refreshToken;

          if (newAccessToken && newRefreshToken) {
            setToken("accessToken", newAccessToken);
            setToken("refreshToken", newRefreshToken);
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

            console.log("Token refreshed successfully");
            return apiClient(originalRequest);
          }
        } catch (refreshError) {
          console.error("Failed to refresh token:", refreshError);
          clearTokens();
          // redirectToLogin();
        }
      }

      return Promise.reject(error);
    }
  );

  // Provide Axios instance globally
  nuxtApp.provide("axios", apiClient);
});
