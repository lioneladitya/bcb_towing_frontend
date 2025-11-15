// src/api/orderPriceApi.js
import axiosInstance from "../axiosInstance";

const orderPriceApi = {
  getActive: () => axiosInstance.get("/order-prices/active"),
  getAll: () => axiosInstance.get("/order-prices"),
  getById: (id) => axiosInstance.get(`/order-prices/${id}`),
};

export default orderPriceApi;
