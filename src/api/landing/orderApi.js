// src/api/orderApi.js
import axiosInstance from "../db";

const orderApi = {
  create: (data) => axiosInstance.post("/orders", data),
  // ... (opsional) get, update, etc.
};

export default orderApi;
