// src/api/orderPriceApi.js
import axiosInstance from "../db";

const orderPriceApi = {
  getActive: () => axiosInstance.get("/order-prices/active"),
  getAll: () => axiosInstance.get("/order-prices"),
  getById: (id) => axiosInstance.get(`/order-prices/${id}`),
};

export default orderPriceApi;
