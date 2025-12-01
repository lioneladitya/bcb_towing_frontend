// src/api/admin/roleAdminApi.js
import axiosInstance from "../axiosInstance";

const roleAdminApi = {
  // Get all roles
  getAllRoles: async () => {
    const response = await axiosInstance.get("/roles");
    console.log("📊 getAllRoles response:", response.data); // ✅ Debug log
    return response.data;
  },

  // Get role by ID
  getRoleById: async (id) => {
    const response = await axiosInstance.get(`/roles/${id}`);
    console.log("📊 getRoleById response:", response.data); // ✅ Debug log
    return response.data;
  },

  // Create new role
  createRole: async (data) => {
    const response = await axiosInstance.post("/roles", data);
    console.log("📊 createRole response:", response.data); // ✅ Debug log
    return response.data;
  },

  // Update role
  updateRole: async (id, data) => {
    const response = await axiosInstance.put(`/roles/${id}`, data);
    console.log("📊 updateRole response:", response.data); // ✅ Debug log
    return response.data;
  },

  // Delete role
  deleteRole: async (id) => {
    const response = await axiosInstance.delete(`/roles/${id}`);
    console.log("📊 deleteRole response:", response.data); // ✅ Debug log
    return response.data;
  },

  // Assign permission to role
  assignPermission: async (roleId, permissionId) => {
    const response = await axiosInstance.post(`/roles/${roleId}/permissions`, {
      permission_id: permissionId,
    });
    console.log("📊 assignPermission response:", response.data); // ✅ Debug log
    return response.data;
  },

  // ✅ NEW: Remove permission from role
  removePermission: async (roleId, permissionId) => {
    const response = await axiosInstance.delete(
      `/roles/${roleId}/permissions/${permissionId}`
    );
    console.log("📊 removePermission response:", response.data);
    return response.data;
  },

  // ✅ NEW: Sync permissions (bulk update)
  syncPermissions: async (roleId, permissionIds) => {
    try {
      console.log("🔄 Syncing permissions for role:", roleId);
      console.log("🔄 New permission IDs:", permissionIds);

      // Get current permissions
      const currentRole = await roleAdminApi.getRoleById(roleId);
      const currentPermissions = currentRole.data?.permissions || [];
      const currentIds = currentPermissions.map((p) => p.id);

      console.log("📋 Current permission IDs:", currentIds);

      // Find permissions to remove
      const toRemove = currentIds.filter((id) => !permissionIds.includes(id));
      console.log("❌ Permissions to remove:", toRemove);

      // Find permissions to add
      const toAdd = permissionIds.filter((id) => !currentIds.includes(id));
      console.log("✅ Permissions to add:", toAdd);

      // Remove old permissions
      for (const permId of toRemove) {
        try {
          await roleAdminApi.removePermission(roleId, permId);
          console.log(`✅ Removed permission ${permId}`);
        } catch (error) {
          console.error(`❌ Failed to remove permission ${permId}:`, error);
        }
      }

      // Add new permissions
      for (const permId of toAdd) {
        try {
          await roleAdminApi.assignPermission(roleId, permId);
          console.log(`✅ Added permission ${permId}`);
        } catch (error) {
          console.error(`❌ Failed to assign permission ${permId}:`, error);
        }
      }

      console.log("🎉 Permissions sync completed");
      return { success: true, message: "Permissions synced successfully" };
    } catch (error) {
      console.error("❌ Error syncing permissions:", error);
      throw error;
    }
  },
};

export default roleAdminApi;
