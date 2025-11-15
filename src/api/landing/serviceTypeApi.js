// src/api/landing/serviceTypeApi.js
import axiosInstance from "../axiosInstance";
const getServiceTypes = async () => {
  const res = await axiosInstance.get("/service-types");
  return res.data?.data || [];
};

export default getServiceTypes;