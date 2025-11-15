// src/api/landing/orderApi.js
import axiosInstance from "../axiosInstance";

const orderApi = {
  create: (payload) => axiosInstance.post("/orders", payload),
  getAll: () => axiosInstance.get("/orders"),
  getById: (id) => axiosInstance.get(`/orders/${id}`),
  
   // baru: get dengan query params (misalnya customer_name)
   get: (params) => axiosInstance.get("/orders", { params }),
};

export default orderApi;

