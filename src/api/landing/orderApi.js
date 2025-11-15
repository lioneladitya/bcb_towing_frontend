// src/api/orderApi.js
import axiosInstance from "../axiosInstance";

const orderApi = {
  create: (data) => axiosInstance.post("/orders", data),
  // ... (opsional) get, update, etc.
};

export default orderApi;
