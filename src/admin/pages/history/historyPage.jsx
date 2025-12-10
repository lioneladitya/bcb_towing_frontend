// src/admin/pages/history/historyPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import DataTable from "../../components/Elements/dataTable";
import Badge from "../../components/Elements/badge";
import Alert from "../../components/Elements/alertAdmin";
import Button from "../../components/Elements/buttonAdmin";
import {
  getOrders,
  deleteOrder,
  updateOrder,
  getRevenueSummary,
} from "../../../api/admin/orderAdminApi";
import {
  MapPin,
  Search,
  RefreshCcw,
  History,
  AlertCircle,
  Edit2,
  Trash2,
  Calendar,
  Package,
} from "lucide-react";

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

const HistoryPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [monthFilter, setMonthFilter] = useState(""); // "YYYY-MM"
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modal states
  const [detailModal, setDetailModal] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Edit modal states
  const [editModal, setEditModal] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editStatus, setEditStatus] = useState(2);

  // State untuk history pendapatan
  const [revenueLoading, setRevenueLoading] = useState(true);
  const [revenueError, setRevenueError] = useState("");
  const [revenueSummary, setRevenueSummary] = useState({
    total_revenue: 0,
    monthly: [],
  });

  const loadCompletedOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrders();

      // Filter hanya pesanan dengan status Completed (status === 2)
      const completedOrders = data.filter((o) => o.status === 2);

      const mapped = completedOrders.map((o) => {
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
          status: "Completed",
          statusVariant: "success",
          amount,
          createdAt: o.created_at,
          completedAt: o.updated_at || o.created_at,
        };
      });

      setOrders(mapped);
      setFiltered(mapped);
    } catch (err) {
      console.error("Gagal load history:", err);
      setError(err?.response?.data?.message || "Gagal memuat data riwayat");
    } finally {
      setLoading(false);
    }
  };

  // helper hit /orders/revenue dengan filter bulan (kalau ada)
  const computeDateRangeFromMonth = (monthValue) => {
    // monthValue: "YYYY-MM"
    if (!monthValue) return { start_date: null, end_date: null };
    const [year, month] = monthValue.split("-");
    const start = new Date(Number(year), Number(month) - 1, 1);
    const end = new Date(Number(year), Number(month), 0); // last day of month
    const toYMD = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(d.getDate()).padStart(2, "0")}`;
    return {
      start_date: toYMD(start),
      end_date: toYMD(end),
    };
  };

  // Ambil history pendapatan bulanan
  const loadRevenueSummary = async (monthValue = "") => {
    try {
      setRevenueLoading(true);
      setRevenueError("");

      const { start_date, end_date } = computeDateRangeFromMonth(monthValue);

      const params = {};
      if (start_date) params.start_date = start_date;
      if (end_date) params.end_date = end_date;

      const res = await getRevenueSummary(params); // GET /orders/revenue

      // asumsi response: { success, message, data: { total_revenue, monthly: [...] } }
      if (res && res.data) {
        setRevenueSummary({
          total_revenue: res.data.total_revenue || 0,
          monthly: Array.isArray(res.data.monthly) ? res.data.monthly : [],
        });
      } else {
        setRevenueSummary({
          total_revenue: 0,
          monthly: [],
        });
      }
    } catch (err) {
      console.error("Gagal load revenue summary:", err);
      setRevenueError(
        err?.response?.data?.message || "Gagal memuat ringkasan pendapatan"
      );
      setRevenueSummary({
        total_revenue: 0,
        monthly: [],
      });
    } finally {
      setRevenueLoading(false);
    }
  };

  useEffect(() => {
    loadCompletedOrders();
    loadRevenueSummary(monthFilter);

    // Auto-refresh setiap 30 detik untuk data real-time
    const interval = setInterval(() => {
      loadCompletedOrders();
      loadRevenueSummary(monthFilter);
    }, 30000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filter dengan search + monthFilter
  useEffect(() => {
    let data = orders;

    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (o) =>
          String(o.id).toLowerCase().includes(q) ||
          (o.orderCode || "").toLowerCase().includes(q) || // search by kode pesanan
          o.customer.toLowerCase().includes(q) ||
          o.service.toLowerCase().includes(q) ||
          o.location.toLowerCase().includes(q)
      );
    }

    if (monthFilter) {
      const [year, month] = monthFilter.split("-");
      data = data.filter((o) => {
        const d = new Date(o.completedAt);
        if (Number.isNaN(d.getTime())) return false;
        return (
          d.getFullYear() === Number(year) &&
          d.getMonth() + 1 === Number(month)
        );
      });
    }

    setFiltered(data);
    setCurrentPage(1);
  }, [search, monthFilter, orders]);

  const handleView = (row) => {
    navigate(`/admin/orders/${row.id}`);
  };

  const handleEdit = (row) => {
    setEditModal(row);
    setEditStatus(row.raw.status || 2);
  };

  const handleDelete = (row) => {
    setDeleteModal(row);
  };

  const confirmDelete = async () => {
    if (!deleteModal) return;

    try {
      setDeleteLoading(true);
      await deleteOrder(deleteModal.raw.id);
      setSuccess("Riwayat pesanan berhasil dihapus");
      setDeleteModal(null);
      await loadCompletedOrders();
      await loadRevenueSummary(monthFilter);
    } catch (err) {
      console.error("Gagal hapus order:", err);
      setError(
        err?.response?.data?.message || "Gagal menghapus riwayat pesanan"
      );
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
      await loadCompletedOrders();
      await loadRevenueSummary(monthFilter);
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
          label: "Completed",
          color: "green",
          bgColor: "bg-green-100",
          textColor: "text-green-800",
        };
    }
  };

  const resetFilter = () => {
    setSearch("");
    setMonthFilter("");
    // reload summary tanpa filter
    loadRevenueSummary("");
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

  const currentStatusPreview = getStatusLabel(editStatus);

  // Helper: format bulan (timestamp) dari backend ke "Nov 2025"
  const formatMonthLabel = (value) => {
    if (!value) return "-";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "-";
    return d.toLocaleDateString("id-ID", {
      month: "short",
      year: "numeric",
    });
  };

  const formatCurrency = (val) =>
    `Rp ${Number(val || 0).toLocaleString("id-ID")}`;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6"
    >
      {/* Alerts */}
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}
      {success && (
        <Alert
          type="success"
          message={success}
          onClose={() => setSuccess("")}
        />
      )}

      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1
              className="text-3xl font-bold text-gray-900"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Riwayat Pesanan
            </h1>
            <p
              className="text-gray-500 mt-1 font-medium"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Daftar pesanan yang telah selesai
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3">
            <History className="w-5 h-5 text-green-600" />
            <div>
              <p
                className="text-xs text-gray-500 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Total Selesai
              </p>
              <p
                className="text-lg font-bold text-green-600 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {loading ? "-" : orders.length}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filter Bar */}
      <motion.div variants={itemVariants}>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari pelanggan, layanan, lokasi, atau kode pesanan..."
                  className="w-full pl-11 pr-4 py-2.5 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                />
              </div>
            </div>

            {/* Filter bulan */}
            <div className="flex items-center gap-2">
              <input
                type="month"
                value={monthFilter}
                onChange={(e) => {
                  const value = e.target.value;
                  setMonthFilter(value);
                  loadRevenueSummary(value);
                }}
                className="px-3 py-2.5 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              />
            </div>

            {/* Reset Button */}
            <button
              onClick={resetFilter}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-xl border border-transparent hover:border-gray-200 transition-all"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </motion.div>

      {/* Ringkasan Pendapatan Bulanan - DIPINDAH KE BAWAH FILTER */}
      <motion.div variants={itemVariants}>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-50">
                <Calendar className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h2
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Ringkasan Pendapatan Bulanan
                </h2>
                <p
                  className="text-xs text-gray-500 font-medium"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Pendapatan dari pesanan yang sudah selesai (Completed)
                </p>
              </div>
            </div>

            <div className="text-right">
              <p
                className="text-xs text-gray-500 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Total Pendapatan
              </p>
              <p
                className="text-lg font-bold text-emerald-600 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {revenueLoading
                  ? "-"
                  : formatCurrency(revenueSummary.total_revenue)}
              </p>
            </div>
          </div>

          {revenueError && (
            <div className="mt-2 mb-3 text-xs text-red-600 font-medium">
              {revenueError}
            </div>
          )}

          {/* List kartu per bulan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-2">
            {revenueLoading
              ? Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-20 rounded-xl bg-gray-100 animate-pulse"
                  />
                ))
              : revenueSummary.monthly.map((m) => (
                  <div
                    key={m.month}
                    className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center">
                        <Package className="w-4 h-4 text-emerald-700" />
                      </div>
                      <div>
                        <p
                          className="text-xs font-semibold text-gray-500"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {formatMonthLabel(m.month)}
                        </p>
                        <p
                          className="text-sm font-bold text-gray-900"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {formatCurrency(m.month_revenue)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

            {!revenueLoading &&
              revenueSummary.monthly &&
              revenueSummary.monthly.length === 0 && (
                <p className="text-sm text-gray-500 col-span-full">
                  Belum ada data pendapatan.
                </p>
              )}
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
                  Daftar Riwayat
                </h2>
                <p
                  className="text-sm text-gray-500 mt-1 font-semibold"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {loading
                    ? "Memuat data..."
                    : `Menampilkan ${filtered.length} dari ${orders.length} pesanan selesai`}
                </p>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="p-6">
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
          </div>
        </div>
      </motion.div>

      {/* Edit Status Modal */}
      {editModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-50 rounded-lg">
                  <Edit2 className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h2
                    className="text-xl font-bold text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Ubah Status Riwayat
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
            <div className="p-4 bg-green-50 border-b border-green-100">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <p
                  className="text-sm text-green-700 font-medium"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Pesanan ini sudah selesai. Anda dapat mengubah statusnya jika
                  diperlukan.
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
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 font-medium transition-all appearance-none bg-white"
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
              <Button
                variant="secondary"
                size="md"
                className="rounded-xl flex-1"
                onClick={() => setEditModal(null)}
                disabled={editLoading}
              >
                Batal
              </Button>
              <Button
                variant="primary"
                size="md"
                className="rounded-xl flex-1"
                onClick={confirmEdit}
                disabled={editLoading}
              >
                {editLoading ? "Menyimpan..." : "Simpan"}
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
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
                    Hapus Riwayat Pesanan?
                  </h2>
                  <p className="text-sm text-gray-500">
                    Tindakan ini tidak dapat dibatalkan
                  </p>
                </div>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-700">
                  Riwayat pesanan dari{" "}
                  <span className="font-bold text-gray-900">
                    {deleteModal.customer}
                  </span>{" "}
                  akan dihapus permanen dari sistem.
                </p>
              </div>

              <div className="flex justify-end gap-3">
                <Button
                  variant="secondary"
                  size="md"
                  className="rounded-xl"
                  onClick={() => setDeleteModal(null)}
                  disabled={deleteLoading}
                >
                  Batal
                </Button>
                <Button
                  variant="danger"
                  size="md"
                  className="rounded-xl"
                  onClick={confirmDelete}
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

export default HistoryPage;
