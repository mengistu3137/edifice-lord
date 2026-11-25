import axios from "axios";
import { env } from "../config/env.js";
import { useAuthStore } from "../stores/auth.store.js";
import { STORAGE_KEYS } from "./constants.js";

export const apiClient = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Mutex queue variables for handling concurrent 401 token refreshes
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Request Interceptor: Attach in-memory access token
apiClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor: Unwrap standard envelope & handle 401 refresh
apiClient.interceptors.response.use(
  (response) => {
    // Backend standard envelope: { success: true, message: "...", data: {...} }
    return response.data?.data !== undefined
      ? response.data.data
      : response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    // Reject immediately if no response or not 401
    if (
      !error.response ||
      error.response.status !== 401 ||
      originalRequest._retry
    ) {
      const formattedMessage =
        error.response?.data?.message ||
        error.message ||
        "An unexpected network error occurred";
      return Promise.reject(new Error(formattedMessage));
    }

    // Do not attempt refresh on auth endpoints
    if (
      originalRequest.url.includes("/auth/login") ||
      originalRequest.url.includes("/auth/refresh")
    ) {
      useAuthStore.getState().logout();
      return Promise.reject(error);
    }

    if (isRefreshing) {
      // Enqueue simultaneous failing requests
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return apiClient(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    const storedRefreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);

    if (!storedRefreshToken) {
      isRefreshing = false;
      useAuthStore.getState().logout();
      return Promise.reject(error);
    }

    try {
      // Execute unauthenticated direct refresh call
      const response = await axios.post(
        `${env.VITE_API_BASE_URL}/auth/refresh`,
        {
          refreshToken: storedRefreshToken,
        },
      );

      const { accessToken, refreshToken: newRefreshToken } = response.data.data;

      // Update session state
      useAuthStore.getState().setAccessToken(accessToken);
      if (newRefreshToken) {
        localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, newRefreshToken);
      }

      processQueue(null, accessToken);

      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return apiClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      useAuthStore.getState().logout();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
