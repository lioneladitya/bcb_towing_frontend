// src/admin/pages/user/userPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Search,
  Plus,
  Mail,
  Filter,
  RefreshCcw,
  Shield,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import userAdminApi from "../../../api/admin/userAdminApi";
import roleAdminApi from "../../../api/admin/roleAdminApi";
import DataTable from "../../components/Elements/dataTable";
import StatCard from "../../components/Elements/statCard";
import Button from "../../components/Elements/buttonAdmin";
import Alert from "../../components/Elements/alertAdmin";
import ConfirmDialog from "../../components/Elements/confirmDialog";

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

const UserPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingPending, setLoadingPending] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [stats, setStats] = useState({ total: 0, pending: 0 });

  const itemsPerPage = 10;

  // Filter
  const [roleFilter, setRoleFilter] = useState("all");

  // ✅ Dialog states - Gunakan ConfirmDialog
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [approveTarget, setApproveTarget] = useState(null);

  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectTarget, setRejectTarget] = useState(null);

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // ✅ Get role display name from database
  const getRoleDisplayName = (roleName) => {
    if (!roleName || !roles.length) return roleName || "Unknown";

    const roleStr = String(roleName).toLowerCase().trim();
    const foundRole = roles.find(
      (r) =>
        String(r.name || "")
          .toLowerCase()
          .trim() === roleStr
    );

    return foundRole?.name || roleName || "Unknown";
  };

  // ✅ Get role config for styling
  const getRoleConfig = (roleName) => {
    const roleStr = String(roleName || "")
      .toLowerCase()
      .trim();

    const configs = {
      admin: { color: "purple", icon: "👑" },
      operator: { color: "blue", icon: "🔧" },
      user: { color: "gray", icon: "👤" },
    };

    return configs[roleStr] || { color: "gray", icon: "👤" };
  };

  // ✅ Load roles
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
      console.error("❌ Gagal load roles:", err);
      setRoles([
        { id: 1, name: "admin" },
        { id: 2, name: "operator" },
        { id: 3, name: "user" },
      ]);
    }
  };

  // ✅ Load approved users
  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await userAdminApi.getAllUsers();

      if (response.success) {
        const data = response.data || [];
        setUsers(data);
        setFiltered(data);
        calculateStats(data, roles, pendingUsers.length);
      }
    } catch (err) {
      console.error("❌ Gagal load users:", err);
      setError(err?.response?.data?.message || "Gagal memuat data pengguna");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Load pending users
  const loadPendingUsers = async () => {
    try {
      setLoadingPending(true);
      const response = await userAdminApi.getPendingUsers();

      if (response.success) {
        const data = response.data || [];
        setPendingUsers(data);
        calculateStats(users, roles, data.length);
      }
    } catch (err) {
      console.error("❌ Gagal load pending users:", err);
    } finally {
      setLoadingPending(false);
    }
  };

  // ✅ Calculate stats
  const calculateStats = (userData, rolesData, pendingCount = 0) => {
    const dynamicStats = {
      total: userData.length,
      pending: pendingCount,
    };

    rolesData.forEach((role) => {
      if (role && role.name) {
        const count = userData.filter((u) => {
          const userRole = String(u.role || "")
            .toLowerCase()
            .trim();
          const roleName = String(role.name || "")
            .toLowerCase()
            .trim();
          return userRole === roleName;
        }).length;
        dynamicStats[role.name] = count;
      }
    });

    setStats(dynamicStats);
  };

  useEffect(() => {
    loadRoles();
  }, []);

  useEffect(() => {
    if (roles.length > 0) {
      loadUsers();
      loadPendingUsers();
    }
  }, [roles]);

  useEffect(() => {
    if (roles.length > 0 && users.length > 0) {
      calculateStats(users, roles, pendingUsers.length);
    }
  }, [users, roles, pendingUsers]);

  // Filter handler
  useEffect(() => {
    let result = [...users];

    if (roleFilter !== "all") {
      result = result.filter((user) => {
        const userRole = String(user.role || "")
          .toLowerCase()
          .trim();
        const filterRole = String(roleFilter || "")
          .toLowerCase()
          .trim();
        return userRole === filterRole;
      });
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (user) =>
          user.name?.toLowerCase().includes(q) ||
          user.email?.toLowerCase().includes(q) ||
          user.role?.toLowerCase().includes(q)
      );
    }

    setFiltered(result);
    setCurrentPage(1);
  }, [users, roleFilter, search]);

  // ✅ Handle approve user
  const handleApprove = (user) => {
    setApproveTarget(user);
    setShowApproveDialog(true);
  };

  const confirmApprove = async () => {
    if (!approveTarget) return;

    try {
      await userAdminApi.approveUser(approveTarget.id);
      setSuccess(`User ${approveTarget.name} berhasil disetujui`);
      setShowApproveDialog(false);
      setApproveTarget(null);
      loadPendingUsers();
      loadUsers();
    } catch (err) {
      console.error("❌ Gagal approve user:", err);
      setError(err?.response?.data?.message || "Gagal menyetujui user");
      setShowApproveDialog(false);
    }
  };

  const cancelApprove = () => {
    setShowApproveDialog(false);
    setApproveTarget(null);
  };

  // ✅ Handle reject user
  const handleReject = (user) => {
    setRejectTarget(user);
    setShowRejectDialog(true);
  };

  const confirmReject = async () => {
    if (!rejectTarget) return;

    try {
      await userAdminApi.rejectUser(rejectTarget.id);
      setSuccess(`Pendaftaran ${rejectTarget.name} ditolak`);
      setShowRejectDialog(false);
      setRejectTarget(null);
      loadPendingUsers();
    } catch (err) {
      console.error("❌ Gagal reject user:", err);
      setError(err?.response?.data?.message || "Gagal menolak user");
      setShowRejectDialog(false);
    }
  };

  const cancelReject = () => {
    setShowRejectDialog(false);
    setRejectTarget(null);
  };

  const handleView = (row) => {
    navigate(`/admin/users/${row.id}`);
  };

  const handleEdit = (row) => {
    navigate(`/admin/users/edit/${row.id}`);
  };

  // ✅ Handle delete user
  const handleDelete = (row) => {
    setDeleteTarget(row);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      await userAdminApi.deleteUser(deleteTarget.id);
      setSuccess("Pengguna berhasil dihapus");
      setShowDeleteDialog(false);
      setDeleteTarget(null);
      loadUsers();
    } catch (err) {
      console.error("❌ Gagal hapus user:", err);
      setError(err?.response?.data?.message || "Gagal menghapus pengguna");
      setShowDeleteDialog(false);
    }
  };

  const cancelDelete = () => {
    setShowDeleteDialog(false);
    setDeleteTarget(null);
  };

  const resetFilter = () => {
    setRoleFilter("all");
    setSearch("");
  };

  // Avatar component
  const Avatar = ({ name }) => {
    const gradients = [
      "from-blue-500 to-cyan-500",
      "from-green-500 to-emerald-500",
      "from-purple-500 to-pink-500",
      "from-orange-500 to-red-500",
      "from-indigo-500 to-purple-500",
    ];

    const safeName = String(name || "User");
    const colorIndex = safeName.charCodeAt(0) % gradients.length;
    const initial = safeName.charAt(0).toUpperCase();

    return (
      <div
        className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradients[colorIndex]} flex items-center justify-center text-white font-bold shadow-md flex-shrink-0`}
      >
        {initial}
      </div>
    );
  };

  // Table columns
  const columns = [
    {
      label: "No",
      key: "rowNumber",
      render: (row, index) => {
        const pageOffset = (currentPage - 1) * itemsPerPage;
        return (
          <span
            className="font-bold text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {pageOffset + index + 1}
          </span>
        );
      },
    },
    {
      label: "Nama Pengguna",
      key: "name",
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} />
          <div>
            <div
              className="font-semibold text-gray-900"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {row.name || "-"}
            </div>
            <span className="text-xs text-gray-500 font-medium">
              ID: {row.id}
            </span>
          </div>
        </div>
      ),
    },
    {
      label: "Email",
      key: "email",
      render: (row) => (
        <div className="flex items-center gap-2 text-sm">
          <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
            <Mail className="w-3.5 h-3.5 text-blue-600" />
          </div>
          <span
            className="font-semibold text-gray-700 truncate max-w-[200px]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
            title={row.email}
          >
            {row.email || "-"}
          </span>
        </div>
      ),
    },
    {
      label: "Role",
      key: "role",
      render: (row) => {
        const config = getRoleConfig(row.role);
        const colorMap = {
          purple: "bg-purple-50 text-purple-700 border-purple-200",
          blue: "bg-blue-50 text-blue-700 border-blue-200",
          gray: "bg-gray-50 text-gray-700 border-gray-200",
        };

        return (
          <div className="flex items-center gap-2">
            <div
              className={`px-3 py-1.5 rounded-lg border ${
                colorMap[config.color]
              } font-semibold text-sm flex items-center gap-2`}
            >
              <span>{config.icon}</span>
              <span style={{ fontFamily: "'Montserrat', sans-serif" }}>
                {getRoleDisplayName(row.role)}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      label: "Terdaftar",
      key: "created_at",
      render: (row) => (
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Calendar className="w-3.5 h-3.5 text-blue-600" />
          <span
            className="font-semibold"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {row.created_at
              ? new Date(row.created_at).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "-"}
          </span>
        </div>
      ),
    },
  ];

  const getTextColorClass = (color) => {
    const colorMap = {
      purple: "text-purple-600",
      blue: "text-blue-600",
      gray: "text-gray-600",
    };
    return colorMap[color] || "text-gray-600";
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
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1
              className="text-3xl font-bold text-gray-900"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Daftar Pengguna
            </h1>
            <p
              className="text-gray-500 mt-1 font-medium"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Menampilkan {users.length} pengguna aktif
              {pendingUsers.length > 0 &&
                ` • ${pendingUsers.length} menunggu approval`}
            </p>
          </div>

          {/* Quick Stats Compact */}
          <div className="flex items-center gap-3 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3">
            <Users className="w-5 h-5 text-blue-600" />
            <div className="flex items-center gap-4">
              <div>
                <p
                  className="text-xs text-gray-500 font-semibold"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Total
                </p>
                <p
                  className="text-lg font-bold text-gray-900 tabular-nums"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {loading ? "-" : stats.total || 0}
                </p>
              </div>

              {/* Pending Badge */}
              {stats.pending > 0 && (
                <>
                  <div className="h-8 w-px bg-gray-200" />
                  <div>
                    <p
                      className="text-xs text-orange-600 font-semibold"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      Pending
                    </p>
                    <p
                      className="text-lg font-bold text-orange-600 tabular-nums"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {stats.pending}
                    </p>
                  </div>
                </>
              )}

              {roles.slice(0, 2).map((role) => {
                if (!role || !role.name) return null;

                const config = getRoleConfig(role.name);
                const textColorClass = getTextColorClass(config.color);

                return (
                  <React.Fragment key={role.id}>
                    <div className="h-8 w-px bg-gray-200" />
                    <div>
                      <p
                        className={`text-xs ${textColorClass} font-semibold capitalize`}
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {role.name}
                      </p>
                      <p
                        className={`text-lg font-bold ${textColorClass} tabular-nums`}
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {loading ? "-" : stats[role.name] || 0}
                      </p>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-5 gap-5"
      >
        <motion.div variants={itemVariants}>
          <StatCard
            icon={Users}
            label="Total Pengguna"
            value={loading ? "-" : stats.total || 0}
            trend="up"
            trendValue="0"
            gradient="from-blue-500 to-blue-600"
            bgGradient="from-blue-50 to-blue-100"
          />
        </motion.div>

        {/* Pending Users Card */}
        <motion.div variants={itemVariants}>
          <StatCard
            icon={Clock}
            label="Pending Approval"
            value={loadingPending ? "-" : stats.pending || 0}
            trend="neutral"
            trendValue="0"
            gradient="from-orange-500 to-orange-600"
            bgGradient="from-orange-50 to-orange-100"
          />
        </motion.div>

        {roles.map((role) => {
          if (!role || !role.name) return null;

          const config = getRoleConfig(role.name);
          const gradientMap = {
            purple: "from-purple-500 to-purple-600",
            blue: "from-blue-500 to-cyan-600",
            gray: "from-gray-500 to-gray-600",
          };
          const bgGradientMap = {
            purple: "from-purple-50 to-purple-100",
            blue: "from-blue-50 to-cyan-100",
            gray: "from-gray-50 to-gray-100",
          };

          return (
            <motion.div key={role.id} variants={itemVariants}>
              <StatCard
                icon={Shield}
                label={role.name.charAt(0).toUpperCase() + role.name.slice(1)}
                value={loading ? "-" : stats[role.name] || 0}
                trend="up"
                trendValue="0"
                gradient={gradientMap[config.color] || gradientMap.gray}
                bgGradient={bgGradientMap[config.color] || bgGradientMap.gray}
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Pending Users Section - RESPONSIVE */}
      {pendingUsers.length > 0 && (
        <motion.div variants={itemVariants}>
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl shadow-sm border-2 border-orange-200 overflow-hidden">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-orange-600 to-amber-600">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <h2
                    className="text-lg sm:text-xl font-bold text-white"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Menunggu Approval
                  </h2>
                  <p className="text-orange-50 text-xs sm:text-sm font-medium">
                    {pendingUsers.length} user menunggu persetujuan
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-3">
              {pendingUsers.map((user) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl border-2 border-orange-100 p-3 sm:p-4 hover:shadow-md transition-all"
                >
                  {/* Mobile Layout */}
                  <div className="flex flex-col gap-3 sm:hidden">
                    {/* User Info */}
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} />
                      <div className="min-w-0 flex-1">
                        <h3
                          className="font-bold text-gray-900 truncate"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {user.name}
                        </h3>
                        <p className="text-xs text-gray-600 flex items-center gap-1 truncate">
                          <Mail className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{user.email}</span>
                        </p>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-1 text-xs text-gray-500 pl-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>
                        {new Date(user.created_at).toLocaleDateString("id-ID")}
                      </span>
                    </div>

                    {/* Action Buttons - Full Width on Mobile */}
                    <div className="flex gap-2 pt-2 border-t border-gray-100">
                      <button
                        onClick={() => handleApprove(user)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all text-sm"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        <CheckCircle className="w-4 h-4" />
                        Setujui
                      </button>
                      <button
                        onClick={() => handleReject(user)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-all text-sm"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        <XCircle className="w-4 h-4" />
                        Tolak
                      </button>
                    </div>
                  </div>

                  {/* Desktop Layout */}
                  <div className="hidden sm:flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <Avatar name={user.name} />
                      <div className="flex-1 min-w-0">
                        <h3
                          className="font-bold text-gray-900"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {user.name}
                        </h3>
                        <div className="flex items-center gap-3 mt-1 flex-wrap">
                          <span className="text-sm text-gray-600 flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            {user.email}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(user.created_at).toLocaleDateString(
                              "id-ID"
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleApprove(user)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all text-sm whitespace-nowrap"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        <CheckCircle className="w-4 h-4" />
                        Setujui
                      </button>
                      <button
                        onClick={() => handleReject(user)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-all text-sm whitespace-nowrap"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        <XCircle className="w-4 h-4" />
                        Tolak
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Filter Bar */}
      <motion.div variants={itemVariants}>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari nama, email, atau role pengguna..."
                  className="w-full pl-11 pr-4 py-2.5 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-wide mr-1"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <Filter className="w-4 h-4 mr-1.5" />
                Role
              </span>

              <motion.button
                onClick={() => setRoleFilter("all")}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                  roleFilter === "all"
                    ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/30"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                }`}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Semua
              </motion.button>

              {roles.map((role) => {
                if (!role || !role.name) return null;

                const config = getRoleConfig(role.name);
                const colorMap = {
                  purple: {
                    active:
                      "bg-purple-500 text-white border-purple-500 shadow-lg shadow-purple-500/30",
                    inactive:
                      "bg-white text-purple-700 border-purple-200 hover:bg-purple-50",
                  },
                  blue: {
                    active:
                      "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/30",
                    inactive:
                      "bg-white text-blue-700 border-blue-200 hover:bg-blue-50",
                  },
                  gray: {
                    active:
                      "bg-gray-500 text-white border-gray-500 shadow-lg shadow-gray-500/30",
                    inactive:
                      "bg-white text-gray-700 border-gray-200 hover:bg-gray-50",
                  },
                };

                const colors = colorMap[config.color] || colorMap.gray;

                return (
                  <motion.button
                    key={role.id}
                    onClick={() => setRoleFilter(role.name)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all capitalize ${
                      roleFilter === role.name ? colors.active : colors.inactive
                    }`}
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {config.icon} {role.name}
                  </motion.button>
                );
              })}

              <button
                onClick={resetFilter}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-xl border border-transparent hover:border-gray-200 transition-all ml-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <RefreshCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Table Card */}
      <motion.div variants={itemVariants}>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2
                  className="text-xl font-bold text-gray-900"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Pengguna Aktif
                </h2>
                <p
                  className="text-sm text-gray-500 mt-1 font-semibold"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {loading
                    ? "Memuat data..."
                    : `Menampilkan ${filtered.length} dari ${users.length} pengguna`}
                </p>
              </div>
              <Button
                variant="success"
                size="md"
                onClick={() => navigate("/admin/users/create")}
                className="rounded-xl shadow-md hover:shadow-lg px-4 py-2 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Tambah Pengguna
              </Button>
            </div>
          </div>

          <div className="p-6">
            <DataTable
              columns={columns}
              data={filtered}
              actions
              loading={loading}
              striped={true}
              sortable={true}
              searchable={false}
              pagination={true}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </motion.div>

      {/* ✅ ConfirmDialog - Approve */}
      {showApproveDialog && approveTarget && (
        <ConfirmDialog
          variant="success"
          title="Setujui Pendaftaran?"
          message={`User ${approveTarget.name} (${approveTarget.email}) akan disetujui dengan role User. User dapat langsung login ke sistem.`}
          confirmText="Ya, Setujui"
          cancelText="Batal"
          onConfirm={confirmApprove}
          onCancel={cancelApprove}
        />
      )}

      {/* ✅ ConfirmDialog - Reject */}
      {showRejectDialog && rejectTarget && (
        <ConfirmDialog
          variant="danger"
          title="Tolak Pendaftaran?"
          message={`Pendaftaran ${rejectTarget.name} (${rejectTarget.email}) akan ditolak dan dihapus dari sistem. Tindakan ini tidak dapat dibatalkan.`}
          confirmText="Ya, Tolak"
          cancelText="Batal"
          onConfirm={confirmReject}
          onCancel={cancelReject}
        />
      )}

      {/* ✅ ConfirmDialog - Delete */}
      {showDeleteDialog && deleteTarget && (
        <ConfirmDialog
          variant="danger"
          title="Hapus Pengguna?"
          message={`Pengguna ${
            deleteTarget.name
          } dengan role ${getRoleDisplayName(
            deleteTarget.role
          )} akan dihapus permanen dari sistem. Tindakan ini tidak dapat dibatalkan.`}
          confirmText="Ya, Hapus"
          cancelText="Batal"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </motion.div>
  );
};

export default UserPage;
