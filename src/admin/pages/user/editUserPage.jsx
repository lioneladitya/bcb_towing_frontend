// src/admin/pages/user/editUserPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Save,
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  Shield,
  Loader2,
  AlertCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import userAdminApi from "../../../api/admin/userAdminApi";
import roleAdminApi from "../../../api/admin/roleAdminApi";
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

const EditUserPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [roles, setRoles] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Load roles
  const loadRoles = async () => {
    try {
      const response = await roleAdminApi.getAllRoles();
      if (response.success) {
        const validRoles = (response.data || []).filter(
          (role) => role && role.name
        );
        setRoles(validRoles);
      }
    } catch (err) {
      console.error("Error loading roles:", err);
    }
  };

  // Fetch user data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Load roles first
        await loadRoles();

        // Then load user
        const response = await userAdminApi.getUserById(id);
        if (response.success) {
          const user = response.data;
          setFormData({
            name: user.name || "",
            email: user.email || "",
            password: "",
            role: user.role || user.role_id || "",
          });
        }
      } catch (error) {
        console.error("Error fetching user:", error);
        setError(
          error?.response?.data?.message || "Gagal mengambil data pengguna"
        );

        setTimeout(() => {
          navigate("/admin/users");
        }, 2000);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  // Get role config for styling
  const getRoleConfig = (roleName) => {
    const roleStr = String(roleName || "")
      .toLowerCase()
      .trim();

    const configs = {
      admin: {
        icon: "👑",
        color: "purple",
        gradient: "from-purple-500 to-purple-600",
      },
      operator: {
        icon: "🔧",
        color: "blue",
        gradient: "from-blue-500 to-cyan-600",
      },
      user: {
        icon: "👤",
        color: "gray",
        gradient: "from-gray-500 to-gray-600",
      },
    };

    return configs[roleStr] || configs.user;
  };

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Handle blur
  const handleBlur = (field) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
    validateField(field);
  };

  // Validate single field
  const validateField = (field) => {
    const newErrors = { ...errors };

    switch (field) {
      case "name":
        if (!formData.name.trim()) {
          newErrors.name = "Nama lengkap harus diisi";
        } else if (formData.name.trim().length < 3) {
          newErrors.name = "Nama minimal 3 karakter";
        } else {
          delete newErrors.name;
        }
        break;

      case "email":
        if (!formData.email.trim()) {
          newErrors.email = "Email harus diisi";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = "Format email tidak valid";
        } else {
          delete newErrors.email;
        }
        break;

      case "password":
        if (formData.password && formData.password.length < 6) {
          newErrors.password = "Password minimal 6 karakter";
        } else {
          delete newErrors.password;
        }
        break;

      case "role":
        if (!formData.role) {
          newErrors.role = "Role harus dipilih";
        } else {
          delete newErrors.role;
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nama lengkap harus diisi";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Nama minimal 3 karakter";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email harus diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (formData.password && formData.password.length < 6) {
      newErrors.password = "Password minimal 6 karakter";
    }

    if (!formData.role) {
      newErrors.role = "Role harus dipilih";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  // src/admin/pages/user/editUserPage.jsx

  // ✅ Handle submit - PERBAIKAN
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      password: true,
      role: true,
    });

    if (!validateForm()) {
      setError("Mohon perbaiki kesalahan pada form");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      console.log("📋 =========================");
      console.log("📋 SUBMIT FORM DATA");
      console.log("📋 Current formData:", formData);
      console.log("📋 Available roles:", roles);
      console.log("📋 Selected role (from form):", formData.role);
      console.log("📋 Type:", typeof formData.role);

      // ✅ CRITICAL: Convert role NAME to role ID
      const selectedRoleObj = roles.find((r) => {
        const roleName = String(r.name || "")
          .toLowerCase()
          .trim();
        const formRole = String(formData.role || "")
          .toLowerCase()
          .trim();
        console.log(`  🔍 Comparing: "${roleName}" === "${formRole}"`);
        return roleName === formRole;
      });

      console.log("📋 Selected role object:", selectedRoleObj);

      if (!selectedRoleObj) {
        console.error("❌ ROLE NOT FOUND!");
        console.error("   formData.role:", formData.role);
        console.error(
          "   Available role names:",
          roles.map((r) => r.name)
        );
        setError("Role tidak valid. Silakan refresh halaman dan coba lagi.");
        setSubmitting(false);
        return;
      }

      const roleId = selectedRoleObj.id;
      console.log("✅ Role ID to send:", roleId);
      console.log("✅ Type:", typeof roleId);

      // ✅ Build payload with ROLE ID (integer)
      const updateData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        role: roleId, // ✅ KIRIM ROLE ID, BUKAN NAME
      };

      // Only include password if provided
      if (formData.password && formData.password.trim()) {
        updateData.password = formData.password.trim();
        console.log("  ✅ Password will be updated");
      }

      console.log("📤 Final payload to backend:", updateData);
      console.log(
        "📤 Payload stringified:",
        JSON.stringify(updateData, null, 2)
      );
      console.log("📋 =========================");

      const response = await userAdminApi.updateUser(id, updateData);

      console.log("✅ Response from backend:", response);

      if (response.success) {
        setSuccess("Data pengguna berhasil diperbarui");

        setTimeout(() => {
          navigate("/admin/users", {
            state: { success: "Data pengguna berhasil diperbarui" },
          });
        }, 1500);
      }
    } catch (error) {
      console.error("❌ Error updating user:", error);
      console.error("❌ Error response:", error.response?.data);
      console.error("❌ Error message:", error.message);
      setError(
        error.response?.data?.message || "Gagal memperbarui data pengguna"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p
            className="text-gray-600 font-semibold text-lg"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Memuat data pengguna...
          </p>
        </div>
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
          >
            <Alert type="error" message={error} onClose={() => setError("")} />
          </motion.div>
        )}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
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
        <button
          onClick={() => navigate("/admin/users")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span
            className="font-semibold"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Kembali ke Daftar Pengguna
          </span>
        </button>

        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-3xl font-bold text-gray-900"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Edit Data Pengguna
            </h1>
            <p
              className="text-gray-500 mt-1 font-medium"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Perbarui informasi pengguna sistem BCB Towing
            </p>
          </div>

          {/* User ID Badge */}
          <div className="bg-blue-50 border border-blue-200 px-4 py-2 rounded-xl">
            <p className="text-xs text-blue-600 font-semibold">ID Pengguna</p>
            <p className="text-lg font-bold text-blue-700">#{id}</p>
          </div>
        </div>
      </motion.div>

      {/* Form Card */}
      <motion.div variants={itemVariants}>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
            <h2
              className="text-xl font-bold text-white flex items-center gap-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <User className="w-6 h-6" />
              Informasi Pengguna
            </h2>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8">
            <div className="space-y-6">
              {/* Name */}
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur("name")}
                    className={`w-full pl-12 pr-4 py-3.5 border-2 ${
                      errors.name && touched.name
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                    } rounded-xl focus:ring-2 focus:ring-opacity-20 outline-none transition-all font-medium`}
                    placeholder="Masukkan nama lengkap"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  />
                  {errors.name && touched.name && (
                    <XCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
                  )}
                  {!errors.name && touched.name && formData.name && (
                    <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                  )}
                </div>
                {errors.name && touched.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 text-sm text-red-500 flex items-center gap-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.name}
                  </motion.p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Alamat Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur("email")}
                    className={`w-full pl-12 pr-4 py-3.5 border-2 ${
                      errors.email && touched.email
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                    } rounded-xl focus:ring-2 focus:ring-opacity-20 outline-none transition-all font-medium`}
                    placeholder="user@example.com"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  />
                  {errors.email && touched.email && (
                    <XCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
                  )}
                  {!errors.email && touched.email && formData.email && (
                    <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                  )}
                </div>
                {errors.email && touched.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 text-sm text-red-500 flex items-center gap-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.email}
                  </motion.p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Password Baru
                  <span className="ml-2 text-xs text-gray-500 font-normal">
                    (Opsional - Kosongkan jika tidak ingin mengubah)
                  </span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur("password")}
                    className={`w-full pl-12 pr-12 py-3.5 border-2 ${
                      errors.password && touched.password
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                    } rounded-xl focus:ring-2 focus:ring-opacity-20 outline-none transition-all font-medium`}
                    placeholder="Minimal 6 karakter"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && touched.password && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 text-sm text-red-500 flex items-center gap-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.password}
                  </motion.p>
                )}
                {formData.password && !errors.password && (
                  <p className="mt-1.5 text-sm text-green-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Password valid
                  </p>
                )}
              </div>

              {/* Role - Dynamic dari API */}
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Role Pengguna <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur("role")}
                    className={`w-full pl-12 pr-4 py-3.5 border-2 ${
                      errors.role && touched.role
                        ? "border-red-500"
                        : "border-gray-200 focus:border-blue-500"
                    } rounded-xl focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none appearance-none bg-white transition-all font-medium cursor-pointer`}
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <option value="">Pilih Role</option>
                    {roles.map((role) => {
                      const config = getRoleConfig(role.name);
                      return (
                        <option key={role.id} value={role.name}>
                          {config.icon}{" "}
                          {role.name.charAt(0).toUpperCase() +
                            role.name.slice(1)}
                        </option>
                      );
                    })}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
                {errors.role && touched.role && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 text-sm text-red-500 flex items-center gap-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.role}
                  </motion.p>
                )}

                {/* Role Description */}
                {formData.role && !errors.role && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg"
                  >
                    <p className="text-xs text-blue-700 font-medium">
                      {formData.role === "admin" &&
                        "Administrator memiliki akses penuh ke seluruh sistem"}
                      {formData.role === "operator" &&
                        "Operator dapat mengelola pesanan dan customer"}
                      {formData.role === "user" &&
                        "User memiliki akses terbatas untuk melihat data"}
                    </p>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate("/admin/users")}
                className="flex-1 px-6 py-3.5 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={submitting || Object.keys(errors).length > 0}
                className="flex-1 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Menyimpan Perubahan...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Perbarui Data
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default EditUserPage;
