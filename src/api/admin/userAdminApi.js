// src/api/admin/userAdminApi.js
import axiosInstance from "../axiosInstance";

const userAdminApi = {
  // Get all users
  getAllUsers: async () => {
    const response = await axiosInstance.get("/users");
    return response.data;
  },

  // Get pending users (menunggu approval)
  getPendingUsers: async () => {
    const response = await axiosInstance.get("/users/pending");
    return response.data;
  },

  // Approve user
  approveUser: async (userId) => {
    const response = await axiosInstance.put(`/users/${userId}/approve`);
    return response.data;
  },

  // Reject user
  rejectUser: async (userId) => {
    const response = await axiosInstance.put(`/users/${userId}/reject`);
    return response.data;
  },

  // Get user by ID
  getUserById: async (id) => {
    const response = await axiosInstance.get(`/users/${id}`);
    return response.data;
  },

  // ✅ FIX INI - Ganti dari /auth/register ke /users
  createUser: async (data) => {
    const response = await axiosInstance.post("/users", data); // ✅ Pakai /users
    return response.data;
  },

  // Update user
  updateUser: async (id, data) => {
    const response = await axiosInstance.put(`/users/${id}`, data);
    return response.data;
  },

  // Delete user
  deleteUser: async (id) => {
    const response = await axiosInstance.delete(`/users/${id}`);
    return response.data;
  },
};

export default userAdminApi;
