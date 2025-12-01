// src/admin/pages/role/RoleDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Shield, Calendar, Edit } from "lucide-react";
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

const RoleDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [role, setRole] = useState(null);
  const [error, setError] = useState("");

  const loadRole = async () => {
    try {
      const res = await roleAdminApi.getRoleById(id);
      const r = res?.data || null;
      console.log("role detail api:", res);

      if (!r) {
        setError("Role tidak ditemukan");
        return;
      }

      setRole(r);
    } catch (err) {
      console.error("loadRole error:", err);
      setError("Gagal mengambil data role");
    }
  };

  useEffect(() => {
    if (!id) return;
    loadRole();
  }, [id]);

  const handleBack = () => {
    navigate("/admin/roles");
  };

  const handleEdit = () => {
    navigate(`/admin/roles/${id}/edit`);
  };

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
      </AnimatePresence>

      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <button
                onClick={handleBack}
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
              Detail Role
            </h1>
            <p
              className="text-gray-500 mt-1 font-medium"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Informasi lengkap role dan permission yang dimiliki
            </p>
          </div>

          <Button
            onClick={handleEdit}
            className="rounded-xl shadow-md hover:shadow-lg px-4 py-2 flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit Role
          </Button>
        </div>
      </motion.div>

      {!role ? (
        <motion.div variants={itemVariants}>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm text-gray-500">Memuat data role...</p>
          </div>
        </motion.div>
      ) : (
        <motion.div variants={itemVariants}>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Nama Role */}
            <div className="p-6 border-b border-gray-200">
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-1">
                  <h3
                    className="text-sm font-bold text-gray-700"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Nama Role
                  </h3>
                </div>
                <div className="col-span-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p
                        className="text-base font-semibold text-gray-900 capitalize"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {role.name}
                      </p>
                      <span className="text-xs text-gray-500 font-medium">
                        ID: {role.id}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Permission */}
            <div className="p-6 border-b border-gray-200">
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-1">
                  <h3
                    className="text-sm font-bold text-gray-700"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Permission
                  </h3>
                </div>
                <div className="col-span-3">
                  {role.permissions && role.permissions.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {role.permissions.map((perm) => (
                        <span
                          key={perm.id}
                          className="px-3 py-1.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-full text-xs font-semibold"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {perm.name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      Belum ada permission untuk role ini
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Dibuat Pada */}
            <div className="p-6">
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-1">
                  <h3
                    className="text-sm font-bold text-gray-700"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Dibuat Pada
                  </h3>
                </div>
                <div className="col-span-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-purple-600" />
                    <span
                      className="font-semibold"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {role.created_at
                        ? new Date(role.created_at).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "-"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default RoleDetailPage;
