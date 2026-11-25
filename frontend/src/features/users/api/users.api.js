import { apiClient } from "../../../lib/axios.js";

export const usersApi = {
  getAll: async () => {
    return apiClient.get("/users");
  },
  create: async (data) => {
    return apiClient.post("/users", data);
  },
  update: async (id, data) => {
    return apiClient.patch(`/users/${id}`, data);
  },
};
