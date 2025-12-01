// src/admin/pages/user/createUserPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
  AlertCircle,
  CheckCircle2,
  XCircle,
  UserPlus,
  Sparkles,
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

const CreateUserPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [roles, setRoles] = useState([]);
  const [loadingRoles, setLoadingRoles] = useState(true);

  // ✅ JANGAN set default value role_id disini
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role_id: "", // ✅ Empty string, nanti diisi setelah roles load
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Load roles
  useEffect(() => {
    const loadRoles = async () => {
      try {
        setLoadingRoles(true);
        const response = await roleAdminApi.getAllRoles();
        
        console.log("📦 Raw roles response:", response);
        
        if (response.success) {
          const validRoles = (response.data || []).filter(
            (role) => role && role.name
          );
          
          console.log("✅ Valid roles loaded:", validRoles);
          setRoles(validRoles);

          // ✅ JANGAN auto-set default role
          // Biarkan user memilih sendiri
        }
      } catch (err) {
        console.error("❌ Error loading roles:", err);
        setError("Gagal memuat data role");
      } finally {
        setLoadingRoles(false);
      }
    };

    loadRoles();
  }, []);

  // ✅ Helper function untuk get role name dari role_id
  const getRoleNameById = (roleId) => {
    if (!roleId || !roles.length) return "";
    const role = roles.find((r) => r.id === parseInt(roleId));
    return role?.name || "";
  };

  // ✅ Get role config - Terima role_id atau role_name
  const getRoleConfig = (roleIdOrName) => {
    let roleName = "";

    // Jika input adalah number (role_id), cari nama rolenya
    if (
      typeof roleIdOrName === "number" ||
      (!isNaN(roleIdOrName) && roleIdOrName !== "")
    ) {
      roleName = getRoleNameById(roleIdOrName);
    } else {
      roleName = String(roleIdOrName || "")
        .toLowerCase()
        .trim();
    }

    const configs = {
      admin: {
        icon: "👑",
        color: "purple",
        gradient: "from-purple-500 to-purple-600",
        description: "Administrator memiliki akses penuh ke seluruh sistem",
      },
      operator: {
        icon: "🔧",
        color: "blue",
        gradient: "from-blue-500 to-cyan-600",
        description: "Operator dapat mengelola pesanan dan customer",
      },
      user: {
        icon: "👤",
        color: "gray",
        gradient: "from-gray-500 to-gray-600",
        description: "User memiliki akses terbatas untuk melihat data",
      },
    };

    return configs[roleName.toLowerCase()] || configs.user;
  };

  // ✅ Handle input change - Convert role_id to number immediately
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    console.log(`📝 Input changed: ${name} = ${value} (type: ${typeof value})`);
    
    // ✅ Untuk role_id, convert ke number atau biarkan empty string
    let finalValue = value;
    if (name === 'role_id') {
      finalValue = value === "" ? "" : parseInt(value);
      console.log(`🔧 Role ID converted: ${finalValue} (type: ${typeof finalValue})`);
    }
    
    setFormData((prev) => ({
      ...prev,
      [name]: finalValue,
    }));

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
        if (!formData.password) {
          newErrors.password = "Password harus diisi";
        } else if (formData.password.length < 6) {
          newErrors.password = "Password minimal 6 karakter";
        } else {
          delete newErrors.password;
        }
        break;

      case "role_id":
        if (!formData.role_id && formData.role_id !== 0) {
          newErrors.role_id = "Role harus dipilih";
        } else {
          delete newErrors.role_id;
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

    if (!formData.password) {
      newErrors.password = "Password harus diisi";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password minimal 6 karakter";
    }

    if (!formData.role_id && formData.role_id !== 0) {
      newErrors.role_id = "Role harus dipilih";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      password: true,
      role_id: true,
    });

    if (!validateForm()) {
      setError("Mohon perbaiki kesalahan pada form");
      return;
    }

    try {
      setLoading(true);
      setError("");

      console.log("📋 Form Data sebelum submit:", formData);
      console.log("📋 Role ID:", formData.role_id, "Type:", typeof formData.role_id);

      // ✅ Pastikan role adalah number
      const roleValue = typeof formData.role_id === 'number' 
        ? formData.role_id 
        : parseInt(formData.role_id);

      if (isNaN(roleValue)) {
        setError("Role tidak valid");
        setLoading(false);
        return;
      }

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: roleValue, // ✅ Backend expects "role" field (integer)
      };

      console.log("📤 Payload yang dikirim:", payload);
      console.log("📤 Role type:", typeof payload.role);
      console.log("📤 Role value:", payload.role);

      const response = await userAdminApi.createUser(payload);

      console.log("✅ Response dari backend:", response);

      if (response.success) {
        setSuccess("Pengguna berhasil ditambahkan");

        setTimeout(() => {
          navigate("/admin/users", {
            state: { success: "Pengguna baru berhasil ditambahkan" },
          });
        }, 1500);
      }
    } catch (error) {
      console.error("❌ Error creating user:", error);
      console.error("❌ Error response:", error.response?.data);
      setError(error.response?.data?.message || "Gagal menambahkan pengguna");
    } finally {
      setLoading(false);
    }
  };

  // Calculate password strength
  const getPasswordStrength = (password) => {
    if (!password) return { level: 0, text: "", color: "" };

    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    const levels = [
      { level: 1, text: "Sangat Lemah", color: "red" },
      { level: 2, text: "Lemah", color: "orange" },
      { level: 3, text: "Sedang", color: "yellow" },
      { level: 4, text: "Kuat", color: "green" },
      { level: 5, text: "Sangat Kuat", color: "emerald" },
    ];

    return levels[strength - 1] || levels[0];
  };

  const passwordStrength = getPasswordStrength(formData.password);

  if (loadingRoles) {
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
            Memuat form...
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

        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <UserPlus className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1
                  className="text-3xl font-bold text-gray-900"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Tambah Pengguna Baru
                </h1>
                <p
                  className="text-gray-500 font-medium flex items-center gap-1.5"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <Sparkles className="w-4 h-4" />
                  Lengkapi form untuk menambahkan pengguna baru
                </p>
              </div>
            </div>
          </div>

          {/* Info Badge */}
          <div className="bg-green-50 border border-green-200 px-4 py-2 rounded-xl">
            <p className="text-xs text-green-600 font-semibold">Status</p>
            <p className="text-sm font-bold text-green-700">Pengguna Baru</p>
          </div>
        </div>
      </motion.div>

      {/* Form Card */}
      <motion.div variants={itemVariants}>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6">
            <h2
              className="text-xl font-bold text-white flex items-center gap-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <UserPlus className="w-6 h-6" />
              Informasi Pengguna Baru
            </h2>
            <p className="text-green-50 text-sm mt-1">
              Data yang Anda masukkan akan tersimpan di sistem
            </p>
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
                        : "border-gray-200 focus:border-green-500 focus:ring-green-500"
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
                        : "border-gray-200 focus:border-green-500 focus:ring-green-500"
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
                  Password <span className="text-red-500">*</span>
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
                        : "border-gray-200 focus:border-green-500 focus:ring-green-500"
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

                {/* Password Strength Indicator */}
                {formData.password && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-2"
                  >
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`h-1.5 flex-1 rounded-full transition-all ${
                            level <= passwordStrength.level
                              ? `bg-${passwordStrength.color}-500`
                              : "bg-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                    <p
                      className={`text-xs font-semibold text-${passwordStrength.color}-600`}
                    >
                      Kekuatan Password: {passwordStrength.text}
                    </p>
                  </motion.div>
                )}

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
              </div>

              {/* ✅ Role Select */}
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
                    name="role_id"
                    value={formData.role_id}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur("role_id")}
                    className={`w-full pl-12 pr-10 py-3.5 border-2 ${
                      errors.role_id && touched.role_id
                        ? "border-red-500"
                        : "border-gray-200 focus:border-green-500"
                    } rounded-xl focus:ring-2 focus:ring-green-500 focus:ring-opacity-20 outline-none appearance-none bg-white transition-all font-medium cursor-pointer`}
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <option value="">Pilih Role</option>
                    {roles.map((role) => {
                      const config = getRoleConfig(role.name);
                      return (
                        <option key={role.id} value={role.id}>
                          {config.icon} {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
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

                {/* Role Description */}
                {formData.role_id && !errors.role_id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg"
                  >
                    <p className="text-xs text-blue-700 font-medium flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" />
                      {getRoleConfig(formData.role_id).description}
                    </p>
                  </motion.div>
                )}

                {errors.role_id && touched.role_id && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 text-sm text-red-500 flex items-center gap-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.role_id}
                  </motion.p>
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
                disabled={loading || Object.keys(errors).length > 0}
                className="flex-1 px-6 py-3.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Menyimpan Data...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Simpan Pengguna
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

export default CreateUserPage;
