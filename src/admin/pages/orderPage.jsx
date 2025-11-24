// src/admin/pages/OrdersPage.jsx
import React, { useEffect, useState } from "react";
import DataTable from "../components/Elements/dataTable";
import Badge from "../components/Elements/badge";
import Alert from "../components/Elements/alertAdmin";
import OrderDetailModal from "../components/Fragments/order/OrderDetailModal";
import OrderEditModal from "../components/Fragments/order/OrderEditModal";
import ConfirmDialog from "../components/Fragments/order/ConfirmDialog";
import {
  getOrders,
  updateOrder,
  deleteOrder,
} from "../../api/admin/orderAdminApi";
import { MapPin, Search, Filter, RefreshCcw, Package } from "lucide-react";

const OrdersPage = () => {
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
  const [detailModal, setDetailModal] = useState(null);
  const [editModal, setEditModal] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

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
          o.customer.toLowerCase().includes(q) ||
          o.service.toLowerCase().includes(q) ||
          o.location.toLowerCase().includes(q)
      );
    }

    setFiltered(result);
    setCurrentPage(1);
  }, [orders, statusFilter, search]);

  const handleView = (row) => {
    setDetailModal(row);
  };

  const handleEdit = (row) => {
    setEditModal(row);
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

  const handleSaveEdit = async (id, data) => {
    try {
      await updateOrder(id, data);
      setSuccess("Pesanan berhasil diperbarui");
      loadOrders();
    } catch (err) {
      console.error("Gagal update order:", err);
      setError(err?.response?.data?.message || "Gagal memperbarui pesanan");
      throw err;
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

  // Calculate stats
  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "Pending").length,
    progress: orders.filter((o) => o.status === "In Progress").length,
    completed: orders.filter((o) => o.status === "Completed").length,
    cancelled: orders.filter((o) => o.status === "Cancelled").length,
  };

  return (
    <div className="space-y-6">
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
      <div className="flex flex-wrap items-center justify-between gap-4">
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
        <div className="flex items-center gap-3 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3">
          <Package className="w-5 h-5 text-blue-600" />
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
                {loading ? "-" : stats.total}
              </p>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div>
              <p
                className="text-xs text-yellow-600 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Pending
              </p>
              <p
                className="text-lg font-bold text-yellow-600 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {loading ? "-" : stats.pending}
              </p>
            </div>
            <div>
              <p
                className="text-xs text-blue-600 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Progress
              </p>
              <p
                className="text-lg font-bold text-blue-600 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {loading ? "-" : stats.progress}
              </p>
            </div>
            <div>
              <p
                className="text-xs text-green-600 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Selesai
              </p>
              <p
                className="text-lg font-bold text-green-600 tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {loading ? "-" : stats.completed}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari pelanggan, layanan, atau lokasi..."
                className="w-full pl-11 pr-4 py-2.5 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              />
            </div>
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-wide mr-1"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <Filter className="w-4 h-4 mr-1.5" />
              Filter
            </span>
            <button
              onClick={() => setStatusFilter("all")}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                statusFilter === "all"
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/30"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Semua
            </button>
            <button
              onClick={() => setStatusFilter("pending")}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                statusFilter === "pending"
                  ? "bg-yellow-500 text-white border-yellow-500 shadow-lg shadow-yellow-500/30"
                  : "bg-white text-yellow-700 border-yellow-200 hover:bg-yellow-50"
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Pending
            </button>
            <button
              onClick={() => setStatusFilter("progress")}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                statusFilter === "progress"
                  ? "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/30"
                  : "bg-white text-blue-700 border-blue-200 hover:bg-blue-50"
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              In Progress
            </button>
            <button
              onClick={() => setStatusFilter("completed")}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                statusFilter === "completed"
                  ? "bg-green-500 text-white border-green-500 shadow-lg shadow-green-500/30"
                  : "bg-white text-green-700 border-green-200 hover:bg-green-50"
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Completed
            </button>
            <button
              onClick={() => setStatusFilter("cancelled")}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                statusFilter === "cancelled"
                  ? "bg-red-500 text-white border-red-500 shadow-lg shadow-red-500/30"
                  : "bg-white text-red-700 border-red-200 hover:bg-red-50"
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Cancelled
            </button>

            {/* Reset Button */}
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

      {/* Table Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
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

      {/* Modals */}
      {detailModal && (
        <OrderDetailModal
          order={detailModal}
          onClose={() => setDetailModal(null)}
        />
      )}

      {editModal && (
        <OrderEditModal
          order={editModal}
          onClose={() => setEditModal(null)}
          onSave={handleSaveEdit}
        />
      )}

      {deleteModal && (
        <ConfirmDialog
          title="Hapus Pesanan"
          message={`Apakah Anda yakin ingin menghapus pesanan dari ${deleteModal.customer}? Tindakan ini tidak dapat dibatalkan.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteModal(null)}
          loading={deleteLoading}
        />
      )}
    </div>
  );
};

export default OrdersPage;
