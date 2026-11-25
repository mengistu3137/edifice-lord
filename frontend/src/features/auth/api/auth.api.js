import { apiClient } from "../../../lib/axios.js";

export const authApi = {
  login: async (credentials) => {
    return apiClient.post("/auth/login", credentials);
  },

  refresh: async (refreshToken) => {
    return apiClient.post("/auth/refresh", { refreshToken });
  },

  logout: async (refreshToken) => {
    return apiClient.post("/auth/logout", { refreshToken });
  },

  getMe: async () => {
    return apiClient.get("/auth/me");
  },
};
