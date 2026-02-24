import axios, { InternalAxiosRequestConfig } from "axios";
import { API_BASE_URL } from "./apiEndpoints";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

const interceptRequest = (
  requestConfig: InternalAxiosRequestConfig
) => {
    
  requestConfig.headers = {
    ...requestConfig.headers,
    Accept: "application/json",
  };

  return requestConfig;
};

apiClient.interceptors.request.use(interceptRequest);

apiClient.interceptors.response.use(
  response => response,
  error => {
    if (__DEV__) {
      console.log("API Error:", error?.response?.data || error.message);
    }
    return Promise.reject(error);
  }
);