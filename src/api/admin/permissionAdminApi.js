// src/api/admin/permissionAdminApi.js
import axiosInstance from "../axiosInstance";

const permissionAdminApi = {
  // Get all permissions
  getAllPermissions: async () => {
    const response = await axiosInstance.get("/permissions");
    console.log("📊 getAllPermissions response:", response.data);
    return response.data.data; // ✅ Ambil data dari response.data.data
  },

  // Get permissions by user
  getPermissionsByUser: async (userId) => {
    const response = await axiosInstance.get(`/permissions/user/${userId}`);
    console.log("📊 getPermissionsByUser response:", response.data);
    return response.data.data; // ✅ Ambil data dari response.data.data
  },

  // Get permissions grouped by module
  getPermissionsGrouped: async () => {
    const permissions = await permissionAdminApi.getAllPermissions();

    // Group permissions by prefix
    const grouped = permissions.reduce((acc, permission) => {
      // Extract module from permission name (e.g., "role-list" -> "role")
      const parts = permission.name.split("-");
      const module = parts[0];
      const moduleName = module.charAt(0).toUpperCase() + module.slice(1);

      if (!acc[moduleName]) {
        acc[moduleName] = {
          name: moduleName,
          permissions: [],
        };
      }

      acc[moduleName].permissions.push(permission);
      return acc;
    }, {});

    return Object.values(grouped);
  },
};

export default permissionAdminApi;
