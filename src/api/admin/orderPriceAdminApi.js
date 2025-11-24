// src/api/admin/orderPriceAdminApi.js
import axios from "../axiosInstance";

const orderPriceAdminApi = {
  getAll: () => axios.get("/order-prices"),

  create: (data) => axios.post("/order-prices", data),
  update: (id, data) => axios.put(`/order-prices/${id}`, data),
  remove: (id) => axios.delete(`/order-prices/${id}`),

  // MASTER
  getVehicleTypes:  () => axios.get("/vehicle-types"),
  getServiceTypes:  () => axios.get("/service-types"),
  getDistricts:     () => axios.get("/kabupatens"),
};

export default orderPriceAdminApi;
