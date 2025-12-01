// src/admin/pages/role/RoleCreatePage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Shield, Plus } from "lucide-react";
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

const RoleCreatePage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const showToast = (type, message) => {
    if (type === "error") setError(message);
    else setSuccess(message);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast("error", "Nama role wajib diisi");
      return;
    }
    setSaving(true);
    try {
      await roleAdminApi.createRole({ name: name.trim() });
      showToast("success", "Role berhasil dibuat");
      setTimeout(() => navigate("/admin/roles"), 1000);
    } catch (err) {
      console.error("create role error:", err);
      showToast("error", "Gagal membuat role");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate("/admin/roles");
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6 max-w-2xl"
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
          Tambah Role
        </h1>
        <p
          className="text-gray-500 mt-1 font-medium"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Buat role baru untuk sistem akses kontrol
        </p>
      </motion.div>

      {/* Form Card */}
      <motion.div variants={itemVariants}>
        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2
                    className="text-lg font-bold text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Informasi Role
                  </h2>
                  <p className="text-sm text-gray-600 font-medium">
                    Masukkan detail role baru
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Nama Role
                </label>
                <input
                  type="text"
                  className="border-2 border-gray-200 rounded-xl px-4 py-3 w-full text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  placeholder="Contoh: admin, operator, user"
                  value={name}
                  onChange={(e) => setName((e.target.value || "").toLowerCase())}
                />
                <p className="text-xs text-gray-500 mt-2 font-medium">
                  Nama role akan otomatis menjadi huruf kecil
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
              <Button
                variant="secondary"
                type="button"
                onClick={handleCancel}
                className="rounded-xl px-6 py-2.5"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="rounded-xl shadow-md hover:shadow-lg px-6 py-2.5 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                {saving ? "Menyimpan..." : "Simpan"}
              </Button>
            </div>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default RoleCreatePage;
