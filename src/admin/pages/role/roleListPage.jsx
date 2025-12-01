// src/admin/pages/role/RoleListPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Shield, Calendar } from "lucide-react";
import roleAdminApi from "../../../api/admin/roleAdminApi";
import DataTable from "../../components/Elements/dataTable";
import Button from "../../components/Elements/buttonAdmin";
import Toast from "../../components/Elements/toast";
import StatCard from "../../components/Elements/statCard";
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

const RoleListPage = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const showToast = (type, message) => {
    if (type === "error") setError(message);
    else setSuccess(message);
  };

  const loadRoles = async () => {
    setLoading(true);
    try {
      const res = await roleAdminApi.getAllRoles();
      console.log("getAllRoles res:", res);
      const data = Array.isArray(res.data) ? res.data : [];
      setRoles(data);
    } catch (err) {
      console.error("loadRoles error:", err);
      showToast("error", "Gagal memuat data role");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoles();
  }, []);

  const handleCreate = () => {
    navigate("/admin/roles/create");
  };

  const handleDetail = (row) => {
    navigate(`/admin/roles/${row.id}`);
  };

  const handleEdit = (row) => {
    navigate(`/admin/roles/${row.id}/edit`);
  };

  const handleDelete = async (row) => {
    if (!window.confirm(`Yakin ingin menghapus role "${row.name}"?`)) return;
    try {
      await roleAdminApi.deleteRole(row.id);
      showToast("success", "Role berhasil dihapus");
      await loadRoles();
    } catch (err) {
      console.error("delete role error:", err);
      showToast("error", "Gagal menghapus role");
    }
  };

  // data untuk tabel + nomor urut
  const tableData = roles.map((r, index) => {
    const pageOffset = (currentPage - 1) * itemsPerPage;
    return {
      ...r,
      rowNumber: pageOffset + index + 1,
    };
  });

  const columns = [
    {
      label: "No",
      key: "rowNumber",
      render: (row) => (
        <span
          className="font-bold text-gray-900"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {row.rowNumber}
        </span>
      ),
    },
    {
      label: "Nama Role",
      key: "name",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-md">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div
              className="font-semibold text-gray-900 capitalize"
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
      label: "Dibuat Pada",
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
              Role & Permission
            </h1>
            <p
              className="text-gray-500 mt-1 font-medium"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Kelola role dan permission untuk kontrol akses sistem
            </p>
          </div>

          {/* Quick Stats Compact */}
          <div className="flex items-center gap-3 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3">
            <Shield className="w-5 h-5 text-purple-600" />
            <div>
              <p
                className="text-xs text-gray-500 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Total Role
              </p>
              <p
                className="text-lg font-bold text-gray-900 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {loading ? "-" : roles.length}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Card */}
      <motion.div variants={itemVariants}>
        <StatCard
          icon={Shield}
          label="Total Role"
          value={loading ? "-" : roles.length}
          trend="neutral"
          trendValue="0"
          gradient="from-purple-500 to-pink-600"
          bgGradient="from-purple-50 to-pink-100"
        />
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
                  Daftar Role
                </h2>
                <p
                  className="text-sm text-gray-500 mt-1 font-semibold"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {loading
                    ? "Memuat data..."
                    : `Menampilkan ${roles.length} role`}
                </p>
              </div>
              <Button
                variant="success"
                size="md"
                onClick={handleCreate}
                className="rounded-xl shadow-md hover:shadow-lg px-4 py-2 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Tambah Role
              </Button>
            </div>
          </div>

          <div className="p-6">
            <DataTable
              columns={columns}
              data={tableData}
              actions
              loading={loading}
              striped={true}
              sortable={true}
              searchable={false}
              pagination={true}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              onView={handleDetail}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RoleListPage;
