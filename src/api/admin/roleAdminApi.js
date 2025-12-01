// src/api/admin/roleAdminApi.js
import axiosInstance from "../axiosInstance";

const roleAdminApi = {
  // Get all roles
  getAllRoles: async () => {
    const response = await axiosInstance.get("/roles");
    return response.data;
  },

  // Get role by ID
  getRoleById: async (id) => {
    const response = await axiosInstance.get(`/roles/${id}`);
    return response.data;
  },

  // Create new role
  createRole: async (data) => {
    const response = await axiosInstance.post("/roles", data);
    return response.data;
  },

  // Update role
  updateRole: async (id, data) => {
    const response = await axiosInstance.put(`/roles/${id}`, data);
    return response.data;
  },

  // Delete role
  deleteRole: async (id) => {
    const response = await axiosInstance.delete(`/roles/${id}`);
    return response.data;
  },

  // Assign permission to role
  assignPermission: async (roleId, permissionId) => {
    const response = await axiosInstance.post(`/roles/${roleId}/permissions`, {
      permission_id: permissionId,
    });
    return response.data;
  },
};

export default roleAdminApi;
