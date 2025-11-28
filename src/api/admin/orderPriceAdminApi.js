// src/api/admin/orderPriceAdminApi.js
import axiosInstance from "../axiosInstance";

const orderPriceAdminApi = {
  // ========== ORDER PRICE ==========
  getAll: () => axiosInstance.get("/order-prices"),
  getActive: () => axiosInstance.get("/order-prices/active"),
  getById: (id) => axiosInstance.get(`/order-prices/${id}`),
  create: (data) => axiosInstance.post("/order-prices", data),
  update: (id, data) => axiosInstance.put(`/order-prices/${id}`, data),
  remove: (id) => axiosInstance.delete(`/order-prices/${id}`),
  estimate: (data) => axiosInstance.post("/order-prices/estimate", data),
  updateGlobal: (data) => axiosInstance.put("/order-prices/global", data),

  // ========== MASTER DATA ==========
  getVehicleTypes: () => axiosInstance.get("/vehicle-types"),
  getServiceTypes: () => axiosInstance.get("/service-types"),
  
  // ✅ TAMBAH INI - Provinces
  getProvinces: () => axiosInstance.get("/provinsis"),
  
  // ✅ TAMBAH INI - Districts (semua atau by province)
  getDistricts: () => axiosInstance.get("/kabupatens"),
  getDistrictsByProvince: (provinceId) => 
    axiosInstance.get("/kabupatens", { params: { provinsi_id: provinceId } }),
};

export default orderPriceAdminApi;
