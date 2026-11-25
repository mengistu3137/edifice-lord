import { apiClient } from "../../../lib/axios.js";

export const profileApi = {
  updateProfile: async (data) => {
    return apiClient.patch("/auth/profile", data);
  },

  changePassword: async (data) => {
    return apiClient.patch("/auth/password", data);
  },
};
