// src/api/admin/customerGuestAdminApi.js
import axiosInstance from "../axiosInstance";

const customerGuestAdminApi = {
  getAll: async () => {
    const response = await axiosInstance.get("/customers-guest");
    return response;
  },

  getById: async (id) => {
    const response = await axiosInstance.get(`/customers-guest/${id}`);
    return response;
  },

  create: async (data) => {
    const response = await axiosInstance.post("/customers-guest", data);
    return response;
  },

  update: async (id, data) => {
    const response = await axiosInstance.put(`/customers-guest/${id}`, data);
    return response;
  },

  remove: async (id) => {
    const response = await axiosInstance.delete(`/customers-guest/${id}`);
    return response;
  },
};

export default customerGuestAdminApi;
