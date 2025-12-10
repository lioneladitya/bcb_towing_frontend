// src/admin/pages/OrdersPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import DataTable from "../../components/Elements/dataTable";
import Badge from "../../components/Elements/badge";
import Alert from "../../components/Elements/alertAdmin";
import ConfirmDialog from "../../components/Fragments/order/ConfirmDialog";
import {
  getOrders,
  deleteOrder,
  updateOrder,
} from "../../../api/admin/orderAdminApi";
import {
  MapPin,
  Search,
  Filter,
  RefreshCcw,
  Package,
  Save,
  X,
  AlertCircle,
  Edit2,
} from "lucide-react";

const OrdersPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modal states
  const [deleteModal, setDeleteModal] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Edit modal states
  const [editModal, setEditModal] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editStatus, setEditStatus] = useState(0);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrders();

      const mapped = data.map((o) => {
        let statusLabel = "Pending";
        let statusVariant = "warning";

        switch (o.status) {
          case 2:
            statusLabel = "Completed";
            statusVariant = "success";
            break;
          case 1:
            statusLabel = "In Progress";
            statusVariant = "info";
            break;
          case 3:
            statusLabel = "Cancelled";
            statusVariant = "danger";
            break;
          default:
            statusLabel = "Pending";
            statusVariant = "warning";
        }

        const customerName = o.customer_name || "-";
        const serviceName = o.service_type || "-";

        const origin =
          o.origin_district_name ||
          o.origin_subdistrict_name ||
          o.origin_province_name ||
          "-";

        const destination =
          o.destination_district_name ||
          o.destination_subdistrict_name ||
          o.destination_province_name ||
          "-";

        const location = `${origin} → ${destination}`;

        let insurance = "Tidak";
        const insuranceValue = String(o.insurance_option || "").toLowerCase();

        if (
          insuranceValue.includes("dengan") ||
          insuranceValue.includes("yes") ||
          insuranceValue === "true" ||
          o.insurance_option === true ||
          o.insurance_option === 1
        ) {
          insurance = "Ya";
        }

        const amount = `Rp ${Number(o.estimated_price || 0).toLocaleString(
          "id-ID"
        )}`;

        return {
          raw: o,
          id: o.id,
          orderCode: o.order_code, // KODE PESANAN
          customer: customerName,
          service: serviceName,
          location,
          insurance,
          status: statusLabel,
          statusVariant,
          amount,
          createdAt: o.created_at,
        };
      });

      setOrders(mapped);
      setFiltered(mapped);
    } catch (err) {
      console.error("Gagal load orders:", err);
      setError(err?.response?.data?.message || "Gagal memuat data pesanan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // Filter by status + search
  useEffect(() => {
    let result = [...orders];

    if (statusFilter !== "all") {
      result = result.filter((o) => {
        if (statusFilter === "pending") return o.status === "Pending";
        if (statusFilter === "progress") return o.status === "In Progress";
        if (statusFilter === "completed") return o.status === "Completed";
        if (statusFilter === "cancelled") return o.status === "Cancelled";
        return true;
      });
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (o) =>
          String(o.id).toLowerCase().includes(q) ||
          (o.orderCode || "").toLowerCase().includes(q) || // search by kode pesanan
          o.customer.toLowerCase().includes(q) ||
          o.service.toLowerCase().includes(q) ||
          o.location.toLowerCase().includes(q)
      );
    }

    setFiltered(result);
    setCurrentPage(1);
  }, [orders, statusFilter, search]);

  const handleView = (row) => {
    navigate(`/admin/orders/${row.id}`);
  };

  const handleEdit = (row) => {
    setEditModal(row);
    setEditStatus(row.raw.status || 0);
  };

  const handleDelete = (row) => {
    setDeleteModal(row);
  };

  const confirmDelete = async () => {
    if (!deleteModal) return;

    try {
      setDeleteLoading(true);
      await deleteOrder(deleteModal.raw.id);
      setSuccess("Pesanan berhasil dihapus");
      setDeleteModal(null);
      loadOrders();
    } catch (err) {
      console.error("Gagal hapus order:", err);
      setError(err?.response?.data?.message || "Gagal menghapus pesanan");
    } finally {
      setDeleteLoading(false);
    }
  };

  const confirmEdit = async () => {
    if (!editModal) return;

    try {
      setEditLoading(true);
      await updateOrder(editModal.id, {
        status: parseInt(editStatus),
      });
      setSuccess("Status pesanan berhasil diperbarui");
      setEditModal(null);
      loadOrders();
    } catch (err) {
      console.error("Gagal update order:", err);
      setError(err?.response?.data?.message || "Gagal memperbarui pesanan");
      setEditModal(null);
    } finally {
      setEditLoading(false);
    }
  };

  const getStatusLabel = (status) => {
    switch (parseInt(status)) {
      case 0:
        return {
          label: "Pending",
          color: "yellow",
          bgColor: "bg-yellow-100",
          textColor: "text-yellow-800",
        };
      case 1:
        return {
          label: "In Progress",
          color: "blue",
          bgColor: "bg-blue-100",
          textColor: "text-blue-800",
        };
      case 2:
        return {
          label: "Completed",
          color: "green",
          bgColor: "bg-green-100",
          textColor: "text-green-800",
        };
      case 3:
        return {
          label: "Cancelled",
          color: "red",
          bgColor: "bg-red-100",
          textColor: "text-red-800",
        };
      default:
        return {
          label: "Pending",
          color: "yellow",
          bgColor: "bg-yellow-100",
          textColor: "text-yellow-800",
        };
    }
  };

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
      label: "Kode Pesanan",
      key: "orderCode",
      render: (row) => (
        <span
          className="text-xs font-semibold text-gray-800"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {row.orderCode}
        </span>
      ),
    },
    {
      label: "Pelanggan",
      key: "customer",
      render: (row) => (
        <div
          className="font-semibold text-gray-900"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {row.customer}
        </div>
      ),
    },
    {
      label: "Layanan",
      key: "service",
      render: (row) => (
        <div
          className="text-sm text-gray-700 font-medium"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {row.service}
        </div>
      ),
    },
    {
      label: "Lokasi",
      key: "location",
      render: (row) => (
        <div className="flex items-center gap-2 text-xs text-gray-600 max-w-xs">
          <MapPin className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
          <span
            className="truncate font-medium"
            title={row.location}
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {row.location}
          </span>
        </div>
      ),
    },
    {
      label: "Asuransi",
      key: "insurance",
      render: (row) => (
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
            row.insurance === "Ya"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {row.insurance}
        </span>
      ),
    },
    {
      label: "Status",
      key: "status",
      render: (row) => <Badge variant={row.statusVariant}>{row.status}</Badge>,
    },
    {
      label: "Jumlah",
      key: "amount",
      render: (row) => (
        <div
          className="font-bold text-gray-900"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {row.amount}
        </div>
      ),
    },
  ];

  const resetFilter = () => {
    setStatusFilter("all");
    setSearch("");
  };

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "Pending").length,
    progress: orders.filter((o) => o.status === "In Progress").length,
    completed: orders.filter((o) => o.status === "Completed").length,
    cancelled: orders.filter((o) => o.status === "Cancelled").length,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const filterBarVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  };

  const statCardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const statItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (custom) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        delay: custom * 0.1,
        ease: "easeOut",
      },
    }),
  };

  const filterButtonVariants = {
    inactive: { scale: 1, opacity: 0.7 },
    active: { scale: 1, opacity: 1 },
    hover: { scale: 1.05 },
  };

  const currentStatusPreview = getStatusLabel(editStatus);

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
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
            <Alert
              type="error"
              message={error}
              onClose={() => setError("")}
            />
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
      <motion.div
        className="flex flex-wrap items-center justify-between gap-4"
        variants={headerVariants}
      >
        <div>
          <h1
            className="text-3xl font-bold text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Kelola Pesanan
          </h1>
          <p
            className="text-gray-500 mt-1 font-medium"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Kelola dan pantau semua pesanan towing
          </p>
        </div>

        {/* Quick Stats */}
        <motion.div
          className="flex items-center gap-3 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3"
          variants={statCardVariants}
          whileHover={{ boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
        >
          <Package className="w-5 h-5 text-blue-600" />
          <div className="flex items-center gap-4">
            <motion.div
              custom={0}
              variants={statItemVariants}
              initial="hidden"
              animate="visible"
            >
              <p
                className="text-xs text-gray-500 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Total
              </p>
              <motion.p
                className="text-lg font-bold text-gray-900 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                key={loading ? "loading" : stats.total}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {loading ? "-" : stats.total}
              </motion.p>
            </motion.div>

            <div className="h-8 w-px bg-gray-200" />

            <motion.div
              custom={1}
              variants={statItemVariants}
              initial="hidden"
              animate="visible"
            >
              <p
                className="text-xs text-yellow-600 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Pending
              </p>
              <motion.p
                className="text-lg font-bold text-yellow-600 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                key={loading ? "loading-pending" : stats.pending}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {loading ? "-" : stats.pending}
              </motion.p>
            </motion.div>

            <motion.div
              custom={2}
              variants={statItemVariants}
              initial="hidden"
              animate="visible"
            >
              <p
                className="text-xs text-blue-600 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Progress
              </p>
              <motion.p
                className="text-lg font-bold text-blue-600 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                key={loading ? "loading-progress" : stats.progress}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {loading ? "-" : stats.progress}
              </motion.p>
            </motion.div>

            <motion.div
              custom={3}
              variants={statItemVariants}
              initial="hidden"
              animate="visible"
            >
              <p
                className="text-xs text-green-600 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Selesai
              </p>
              <motion.p
                className="text-lg font-bold text-green-600 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                key={loading ? "loading-completed" : stats.completed}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {loading ? "-" : stats.completed}
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Filter Bar */}
      <motion.div
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-5"
        variants={filterBarVariants}
        whileHover={{ boxShadow: "0 4px 15px -3px rgba(0, 0, 0, 0.1)" }}
      >
        <div className="flex flex-col lg:flex-row gap-4">
          <motion.div className="flex-1" whileFocus={{ scale: 1.02 }}>
            <div className="relative">
              <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <motion.input
                type="text"
                placeholder="Cari pelanggan, layanan, lokasi, atau kode pesanan..."
                className="w-full pl-11 pr-4 py-2.5 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                whileFocus={{ scale: 1.01 }}
              />
            </div>
          </motion.div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-wide mr-1"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <Filter className="w-4 h-4 mr-1.5" />
              Filter
            </span>

            {[
              { key: "all", label: "Semua", color: "blue" },
              { key: "pending", label: "Pending", color: "yellow" },
              { key: "progress", label: "In Progress", color: "blue" },
              { key: "completed", label: "Completed", color: "green" },
              { key: "cancelled", label: "Cancelled", color: "red" },
            ].map((filterBtn) => {
              const isActive = statusFilter === filterBtn.key;
              const colorMap = {
                blue: isActive
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/30"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50",
                yellow: isActive
                  ? "bg-yellow-500 text-white border-yellow-500 shadow-lg shadow-yellow-500/30"
                  : "bg-white text-yellow-700 border-yellow-200 hover:bg-yellow-50",
                green: isActive
                  ? "bg-green-500 text-white border-green-500 shadow-lg shadow-green-500/30"
                  : "bg-white text-green-700 border-green-200 hover:bg-green-50",
                red: isActive
                  ? "bg-red-500 text-white border-red-500 shadow-lg shadow-red-500/30"
                  : "bg-white text-red-700 border-red-200 hover:bg-red-50",
              };

              return (
                <motion.button
                  key={filterBtn.key}
                  onClick={() => setStatusFilter(filterBtn.key)}
                  className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                    colorMap[filterBtn.color]
                  }`}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  variants={filterButtonVariants}
                  initial="inactive"
                  animate={isActive ? "active" : "inactive"}
                  whileHover="hover"
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  {filterBtn.label}
                </motion.button>
              );
            })}

            <motion.button
              onClick={resetFilter}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-xl border border-transparent hover:border-gray-200 transition-all ml-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Reset
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Table Card */}
      <motion.div
        className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
        variants={itemVariants}
        whileHover={{ boxShadow: "0 10px 30px -5px rgba(0, 0, 0, 0.08)" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2
                className="text-xl font-bold text-gray-900"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Daftar Pesanan
              </h2>
              <p
                className="text-sm text-gray-500 mt-1 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {loading
                  ? "Memuat data..."
                  : `Menampilkan ${filtered.length} dari ${orders.length} pesanan`}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <DataTable
              columns={columns}
              data={filtered}
              actions
              loading={loading}
              striped={true}
              sortable={false}
              searchable={false}
              pagination={true}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Edit Status Modal */}
      <AnimatePresence>
        {editModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !editLoading && setEditModal(null)}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Edit2 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h2
                      className="text-xl font-bold text-gray-900"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      Ubah Status Pesanan
                    </h2>
                    <p
                      className="text-sm text-gray-500 mt-0.5"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      Order {editModal.id} - {editModal.customer}
                    </p>
                  </div>
                </div>
              </div>

              {/* Info Banner */}
              <div className="p-4 bg-blue-50 border-b border-blue-100">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p
                    className="text-sm text-blue-700 font-medium"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Perubahan status akan langsung mempengaruhi pesanan ini.
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Pilih Status Baru
                  </label>
                  <div className="relative">
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium transition-all appearance-none bg-white"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                      disabled={editLoading}
                    >
                      <option value={0}>Pending - Menunggu Konfirmasi</option>
                      <option value={1}>In Progress - Sedang Diproses</option>
                      <option value={2}>Completed - Selesai</option>
                      <option value={3}>Cancelled - Dibatalkan</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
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
                </div>

                {/* Status Preview */}
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <p
                    className="text-xs text-gray-500 font-semibold mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Status yang akan disimpan:
                  </p>
                  <span
                    className={`inline-flex items-center px-3 py-1.5 rounded-md text-sm font-bold ${currentStatusPreview.bgColor} ${currentStatusPreview.textColor}`}
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {currentStatusPreview.label}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 bg-gray-50 border-t border-gray-200 flex gap-3 rounded-b-2xl">
                <motion.button
                  onClick={() => setEditModal(null)}
                  disabled={editLoading}
                  className="flex-1 px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <X className="w-5 h-5" />
                  Batal
                </motion.button>
                <motion.button
                  onClick={confirmEdit}
                  disabled={editLoading}
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  whileHover={{ scale: editLoading ? 1 : 1.02 }}
                  whileTap={{ scale: editLoading ? 1 : 0.98 }}
                >
                  {editLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Simpan
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ConfirmDialog
              title="Hapus Pesanan"
              message={`Apakah Anda yakin ingin menghapus pesanan dari ${deleteModal.customer}? Tindakan ini tidak dapat dibatalkan.`}
              onConfirm={confirmDelete}
              onCancel={() => setDeleteModal(null)}
              loading={deleteLoading}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default OrdersPage;
