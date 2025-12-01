// misal src/admin/utils/permissionUtils.js
export const hasPermission = (user, required) => {
    const list = user?.permissions || [];
    if (!required || required.length === 0) return true;
    return required.some((p) => list.includes(p));
  };
  