// src/admin/pages/role/RoleEditPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Shield, Save, RotateCcw } from "lucide-react";
import roleAdminApi from "../../../api/admin/roleAdminApi";
import permissionAdminApi from "../../../api/admin/permissionAdminApi";
import Button from "../../components/Elements/buttonAdmin";
import Alert from "../../components/Elements/alertAdmin";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const RoleEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [permissions, setPermissions] = useState([]);
  const [selectedPermissionIds, setSelectedPermissionIds] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const showToast = (type, message) => {
    if (type === "error") setError(message);
    else setSuccess(message);
  };

  const loadRole = async () => {
    try {
      const res = await roleAdminApi.getRoleById(id);
      const r = res?.data;
      if (!r) {
        showToast("error", "Role tidak ditemukan");
        navigate("/admin/roles");
        return;
      }
      setName(r.name || "");
      const currentIds = (r.permissions || []).map((p) => p.id);
      setSelectedPermissionIds(currentIds);
    } catch (err) {
      console.error("loadRole error:", err);
      showToast("error", "Gagal mengambil data role");
      navigate("/admin/roles");
    }
  };

  const loadPermissions = async () => {
    try {
      const list = await permissionAdminApi.getAllPermissions();
      console.log("permissions api:", list);
      setPermissions(list || []);
    } catch (err) {
      console.error("loadPermissions error:", err);
      showToast("error", "Gagal memuat permission");
    }
  };

  useEffect(() => {
    if (!id) return;
    const init = async () => {
      setLoading(true);
      await Promise.all([loadRole(), loadPermissions()]);
      setLoading(false);
    };
    init();
  }, [id]);

  const handleTogglePermission = (permissionId) => {
    setSelectedPermissionIds((prev) =>
      prev.includes(permissionId)
        ? prev.filter((x) => x !== permissionId)
        : [...prev, permissionId]
    );
  };

  // grouped + filtered + sorted permissions
  const groupedPermissions = useMemo(() => {
    const keyword = search.toLowerCase();

    const filtered = permissions
      .filter((p) => p.name.toLowerCase().includes(keyword))
      .sort((a, b) => a.name.localeCompare(b.name));

    return filtered.reduce((acc, perm) => {
      const prefix = perm.name.split("-")[0]; // user-list -> user
      if (!acc[prefix]) acc[prefix] = [];
      acc[prefix].push(perm);
      return acc;
    }, {});
  }, [permissions, search]);

  const handleSelectAll = () => {
    const allIds = Object.values(groupedPermissions)
      .flat()
      .map((p) => p.id);
    setSelectedPermissionIds(allIds);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast("error", "Nama role wajib diisi");
      return;
    }
    setSaving(true);
    try {
      await roleAdminApi.updateRole(id, { name: name.trim() });
      await roleAdminApi.syncPermissions(id, selectedPermissionIds);
      showToast("success", "Role & permission berhasil diperbarui");
      setTimeout(() => navigate(`/admin/roles/${id}`), 1000);
    } catch (err) {
      console.error("update role error:", err);
      showToast("error", "Gagal memperbarui role");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate(`/admin/roles/${id}`);
  };

  if (loading) {
    return (
      <div className="p-4">
        <p className="text-sm text-gray-500">Memuat data role...</p>
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6"
    >
      {/* Alerts */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Alert type="error" message={error} onClose={() => setError("")} />
          </motion.div>
        )}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Alert
              type="success"
              message={success}
              onClose={() => setSuccess("")}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span
              className="font-semibold"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Kembali
            </span>
          </button>
        </div>
        <h1
          className="text-3xl font-bold text-gray-900"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Edit Role & Permission
        </h1>
        <p
          className="text-gray-500 mt-1 font-medium"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Perbarui nama role dan kelola permission yang dimiliki
        </p>
      </motion.div>

      {/* Form Card */}
      <motion.div variants={itemVariants}>
        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Nama Role */}
            <div className="p-6 border-b border-gray-200">
              <label
                className="block text-sm font-bold text-gray-700 mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Nama Role <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="border-2 border-gray-200 rounded-xl px-4 py-3 w-full text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama role"
              />
            </div>

            {/* Permission */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4 gap-3">
                <div className="flex-1">
                  <label
                    className="block text-sm font-bold text-gray-700 mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Permission <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari permission, misal: order, user, price..."
                    className="border border-gray-200 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="mt-6 text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center gap-1 whitespace-nowrap"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <RotateCcw className="w-3 h-3" />
                  Pilih Semua
                </button>
              </div>

              <div className="space-y-4">
                {Object.keys(groupedPermissions).map((prefix) => (
                  <div key={prefix}>
                    <h3
                      className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {prefix}
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {groupedPermissions[prefix].map((perm) => (
                        <label
                          key={perm.id}
                          className="flex items-center gap-2 p-3 rounded-lg border-2 border-gray-100 hover:border-purple-200 hover:bg-purple-50/30 transition-all cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-purple-600 border-2 border-gray-300 rounded focus:ring-2 focus:ring-purple-500/20 cursor-pointer"
                            checked={selectedPermissionIds.includes(perm.id)}
                            onChange={() => handleTogglePermission(perm.id)}
                          />
                          <span
                            className="text-sm font-medium text-gray-700"
                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                          >
                            {perm.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                {permissions.length > 0 &&
                  Object.keys(groupedPermissions).length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">
                      Permission tidak ditemukan untuk kata kunci tersebut.
                    </p>
                  )}

                {permissions.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-8">
                    Belum ada permission terdaftar.
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 bg-gray-50 flex gap-3">
              <Button
                type="button"
                onClick={handleSelectAll}
                variant="secondary"
                className="rounded-xl px-6 py-2.5 flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Pilih Semua (hasil filter)
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="rounded-xl shadow-md hover:shadow-lg px-6 py-2.5 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {saving ? "Menyimpan..." : "Simpan"}
              </Button>
              <Button
                type="button"
                onClick={handleCancel}
                variant="danger"
                className="rounded-xl px-6 py-2.5 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </Button>
            </div>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default RoleEditPage;
