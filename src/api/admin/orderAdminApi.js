// src/api/admin/orderAdminApi.js
import axiosInstance from "../axiosInstance";

export async function getOrders(params = {}) {
  const res = await axiosInstance.get("/orders", { params });
  return res.data?.data || [];
}

export async function getRecentOrders(limit = 5) {
  const list = await getOrders();
  return list.slice(0, limit);
}

// Detail order by ID
export async function getOrderById(id) {
  const res = await axiosInstance.get(`/orders/${id}`);
  return res.data?.data;
}

// Update order
export async function updateOrder(id, data) {
  const res = await axiosInstance.put(`/orders/${id}`, data);
  return res.data?.data;
}

// Delete order
export async function deleteOrder(id) {
  const res = await axiosInstance.delete(`/orders/${id}`);
  return res.data;
}
