// src/admin/pages/user/UserDetailPage.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Mail,
  Shield,
  Calendar,
  Edit,
  Trash2,
  User,
  Tag,
} from "lucide-react";
import userAdminApi from "../../../api/admin/userAdminApi";
import roleAdminApi from "../../../api/admin/roleAdminApi";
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

const UserDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Load roles
  const loadRoles = async () => {
    try {
      const response = await roleAdminApi.getAllRoles();
      if (response.success) {
        setRoles(response.data || []);
      }
    } catch (err) {
      console.error("Error loading roles:", err);
    }
  };

  // Load user detail
  const loadUser = async () => {
    try {
      setLoading(true);
      const response = await userAdminApi.getUserById(id);
      if (response.success) {
        setUser(response.data);
      }
    } catch (err) {
      console.error("Error loading user:", err);
      setError(err?.response?.data?.message || "Gagal memuat detail pengguna");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoles();
    loadUser();
  }, [id]);

  const getRoleDisplayName = (roleName) => {
    if (!roleName || !roles.length) return roleName || "Unknown";
    
    const roleStr = String(roleName).toLowerCase().trim();
    const foundRole = roles.find(r => 
      String(r.name || "").toLowerCase().trim() === roleStr
    );
    
    return foundRole?.name || roleName || "Unknown";
  };

  const getRoleConfig = (roleName) => {
    const roleStr = String(roleName || "").toLowerCase().trim();
    
    const configs = {
      admin: { color: "purple", icon: "👑", bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
      operator: { color: "blue", icon: "🔧", bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
      user: { color: "gray", icon: "👤", bg: "bg-gray-50", border: "border-gray-200", text: "text-gray-700" },
    };

    return configs[roleStr] || { color: "gray", icon: "👤", bg: "bg-gray-50", border: "border-gray-200", text: "text-gray-700" };
  };

  const handleDelete = async () => {
    try {
      setDeleteLoading(true);
      await userAdminApi.deleteUser(id);
      navigate("/admin/users", {
        state: { success: "Pengguna berhasil dihapus" },
      });
    } catch (err) {
      console.error("Error deleting user:", err);
      setError(err?.response?.data?.message || "Gagal menghapus pengguna");
      setDeleteModal(false);
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="p-6">
        <Alert type="error" message={error} />
        <Button
          variant="secondary"
          onClick={() => navigate("/admin/users")}
          className="mt-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kembali
        </Button>
      </div>
    );
  }

  const roleConfig = getRoleConfig(user?.role);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6"
    >
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}

      {/* Header */}
      <motion.div variants={itemVariants}>
        <Button
          variant="secondary"
          onClick={() => navigate("/admin/users")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kembali ke Daftar Pengguna
        </Button>

        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-3xl font-bold text-gray-900"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Detail Pengguna
            </h1>
            <p
              className="text-gray-500 mt-1 font-medium"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Informasi lengkap pengguna sistem
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="warning"
              onClick={() => navigate(`/admin/users/edit/${id}`)}
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button variant="danger" onClick={() => setDeleteModal(true)}>
              <Trash2 className="w-4 h-4 mr-2" />
              Hapus
            </Button>
          </div>
        </div>
      </motion.div>

      {/* User Info Card */}
      <motion.div variants={itemVariants}>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header Card */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-4xl font-bold border-4 border-white/30">
                {String(user?.name || "U").charAt(0).toUpperCase()}
              </div>
              <div>
                <h2
                  className="text-3xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {user?.name || "Unknown"}
                </h2>
                <p className="text-blue-100 text-sm font-medium">
                  ID Pengguna: #{user?.id}
                </p>
                <div className={`inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-lg ${roleConfig.bg} ${roleConfig.border} border`}>
                  <span className="text-2xl">{roleConfig.icon}</span>
                  <span className={`font-bold ${roleConfig.text} capitalize`}>
                    {getRoleDisplayName(user?.role)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email */}
              <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <label className="text-sm font-bold text-blue-700 uppercase tracking-wide">
                    Email
                  </label>
                </div>
                <p
                  className="text-gray-900 font-semibold text-lg break-all"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {user?.email || "-"}
                </p>
              </div>

              {/* Role Name */}
              <div className={`${roleConfig.bg} rounded-xl p-5 border ${roleConfig.border}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-lg bg-${roleConfig.color}-500 flex items-center justify-center`}>
                    <Tag className="w-6 h-6 text-white" />
                  </div>
                  <label className={`text-sm font-bold ${roleConfig.text} uppercase tracking-wide`}>
                    Nama Role
                  </label>
                </div>
                <p
                  className={`${roleConfig.text} font-bold text-lg capitalize`}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {getRoleDisplayName(user?.role)}
                </p>
              </div>

              {/* Created At */}
              <div className="md:col-span-2 bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg bg-gray-500 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">
                    Terdaftar Sejak
                  </label>
                </div>
                <div>
                  <p
                    className="text-gray-900 font-bold text-xl mb-1"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {user?.created_at
                      ? new Date(user.created_at).toLocaleDateString("id-ID", {
                          weekday: "long",
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "-"}
                  </p>
                  {user?.created_at && (
                    <p className="text-gray-500 text-sm">
                      Pukul{" "}
                      {new Date(user.created_at).toLocaleTimeString("id-ID", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      WIB
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
          >
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                  <Trash2 className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h2
                    className="text-lg font-bold text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Hapus Pengguna?
                  </h2>
                  <p className="text-sm text-gray-500">
                    Tindakan ini tidak dapat dibatalkan
                  </p>
                </div>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-700">
                  Pengguna{" "}
                  <span className="font-bold text-gray-900">{user?.name}</span>{" "}
                  dengan role{" "}
                  <span className="font-bold text-gray-900 capitalize">
                    {getRoleDisplayName(user?.role)}
                  </span>{" "}
                  akan dihapus permanen dari sistem.
                </p>
              </div>

              <div className="flex justify-end gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setDeleteModal(false)}
                  disabled={deleteLoading}
                >
                  Batal
                </Button>
                <Button
                  variant="danger"
                  onClick={handleDelete}
                  disabled={deleteLoading}
                >
                  {deleteLoading ? "Menghapus..." : "Ya, Hapus"}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default UserDetailPage;
