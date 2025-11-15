// src/api/landing/orderApi.js
import axiosInstance from "../axiosInstance";

const orderApi = {
  create: (payload) => axiosInstance.post("/orders", payload),
  getAll: () => axiosInstance.get("/orders"),
  getById: (id) => axiosInstance.get(`/orders/${id}`),
};

export default orderApi;

