// src/admin/pages/CustomerPage.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import DataTable from "../../components/Elements/dataTable";
import StatCard from "../../components/Elements/statCard";
import Alert from "../../components/Elements/alertAdmin";
import Button from "../../components/Elements/buttonAdmin";
import { 
  Users, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Search,
  Trash2,
  UserPlus,
  RefreshCcw,
  Package,
  MessageSquare,
} from "lucide-react";
import customerGuestAdminApi from "../../../api/admin/customerGuestAdminApi";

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

const CustomerPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [customers, setCustomers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [stats, setStats] = useState({
    total: 0,
    withEmail: 0,
    withNote: 0,
  });

  const itemsPerPage = 10;

  // Modal states
  const [deleteModal, setDeleteModal] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Show success message from navigation state
  useEffect(() => {
    if (location.state?.success) {
      setSuccess(location.state.success);
      // Clear state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Load customers
  const loadCustomers = async () => {
    try {
      setLoading(true);
      const res = await customerGuestAdminApi.getAll();
      
      // Backend response bisa langsung array atau wrapped
      const data = res.data?.data || res.data || [];
      
      // Map data untuk table
      const mapped = data.map((c) => ({
        raw: c,
        id: c.id,
        name: c.name || "-",
        phone: c.phone || "-",
        email: c.email || "-",
        address: c.address || "-",
        note: c.note || "-",
        pickupDate: c.pickup_date || "-",
        createdAt: c.created_at,
        orderCount: c.order_count || 0,
      }));

      setCustomers(mapped);
      setFiltered(mapped);

      // Calculate stats di frontend
      const withEmail = mapped.filter(c => c.email && c.email !== "-" && c.email !== "").length;
      const withNote = mapped.filter(c => c.note && c.note !== "-" && c.note !== "").length;
      
      setStats({
        total: mapped.length,
        withEmail,
        withNote,
      });
    } catch (err) {
      console.error("Gagal load customers:", err);
      setError(err?.response?.data?.message || "Gagal memuat data pelanggan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  // Filter by search
  useEffect(() => {
    if (search.trim()) {
      const q = search.toLowerCase();
      const result = customers.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.address.toLowerCase().includes(q)
      );
      setFiltered(result);
      setCurrentPage(1);
    } else {
      setFiltered(customers);
    }
  }, [search, customers]);

  const handleView = (row) => {
    // Navigate ke halaman detail
    navigate(`/admin/customers/${row.id}`);
  };

  const handleDelete = (row) => {
    setDeleteModal(row);
  };

  const confirmDelete = async () => {
    if (!deleteModal) return;

    try {
      setDeleteLoading(true);
      await customerGuestAdminApi.remove(deleteModal.id);
      setSuccess("Data pelanggan berhasil dihapus");
      setDeleteModal(null);
      loadCustomers();
    } catch (err) {
      console.error("Gagal hapus customer:", err);
      setError(err?.response?.data?.message || "Gagal menghapus data pelanggan");
    } finally {
      setDeleteLoading(false);
    }
  };

  const resetFilter = () => {
    setSearch("");
  };

  const columns = [
    {
      label: "No",
      key: "rowNumber",
      render: (row, index) => {
        const pageOffset = (currentPage - 1) * itemsPerPage;
        return (
          <span className="font-bold text-gray-900 tabular-nums">
            {pageOffset + index + 1}
          </span>
        );
      },
    },
    {
      label: "Nama Lengkap",
      key: "name",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-md">
            {row.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2)}
          </div>
          <div>
            <div className="font-semibold text-gray-900">
              {row.name}
            </div>
            {row.orderCount > 0 && (
              <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                <Package className="w-3 h-3" />
                {row.orderCount} pesanan
              </span>
            )}
          </div>
        </div>
      ),
    },
    {
      label: "Kontak",
      key: "contact",
      render: (row) => (
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-7 h-7 rounded-lg bg-green-50 flex items-center justify-center">
              <Phone className="w-3.5 h-3.5 text-green-600" />
            </div>
            <span className="font-semibold text-gray-700">
              {row.phone}
            </span>
          </div>
          {row.email !== "-" && (
            <div className="flex items-center gap-2 text-xs">
              <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <span
                className="text-gray-600 truncate max-w-[180px]"
                title={row.email}
              >
                {row.email}
              </span>
            </div>
          )}
        </div>
      ),
    },
    {
      label: "Alamat",
      key: "address",
      render: (row) => (
        <div className="flex items-start gap-2 text-xs text-gray-600 max-w-xs">
          <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
          <span className="line-clamp-2 font-medium" title={row.address}>
            {row.address}
          </span>
        </div>
      ),
    },
    {
      label: "Catatan",
      key: "note",
      render: (row) => (
        <div className="max-w-xs">
          {row.note && row.note !== "-" ? (
            <div className="bg-amber-50 border border-amber-100 rounded-lg px-2.5 py-1.5">
              <span
                className="text-xs text-amber-700 italic line-clamp-2 flex items-center gap-1.5"
                title={row.note}
              >
                <MessageSquare className="w-3 h-3 flex-shrink-0" />
                "{row.note}"
              </span>
            </div>
          ) : (
            <span className="text-xs text-gray-400">-</span>
          )}
        </div>
      ),
    },
    {
      label: "Tanggal Daftar",
      key: "createdAt",
      render: (row) => (
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Calendar className="w-3.5 h-3.5 text-blue-600" />
          <span className="font-semibold">
            {row.createdAt
              ? new Date(row.createdAt).toLocaleDateString("id-ID", {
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
            <h1 className="text-3xl font-bold text-gray-900">
              Kelola Pelanggan
            </h1>
            <p className="text-gray-500 mt-1 font-medium text-sm">
              Data identitas pelanggan yang melakukan pemesanan
            </p>
          </div>

          {/* Quick Stats Compact */}
          <div className="flex items-center gap-3 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex items-center gap-4">
              <div>
                <p className="text-xs text-gray-500 font-semibold">
                  Total
                </p>
                <p className="text-lg font-bold text-gray-900 tabular-nums">
                  {loading ? "-" : stats.total}
                </p>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div>
                <p className="text-xs text-purple-600 font-semibold">
                  Dengan Email
                </p>
                <p className="text-lg font-bold text-purple-600 tabular-nums">
                  {loading ? "-" : stats.withEmail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        <motion.div variants={itemVariants}>
          <StatCard
            icon={Users}
            label="Total Pelanggan"
            value={loading ? "-" : stats.total}
            trend="up"
            trendValue="0"
            gradient="from-blue-500 to-blue-600"
            bgGradient="from-blue-50 to-blue-100"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            icon={Mail}
            label="Dengan Email"
            value={loading ? "-" : stats.withEmail}
            trend="up"
            trendValue="0"
            gradient="from-purple-500 to-purple-600"
            bgGradient="from-purple-50 to-purple-100"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            icon={MessageSquare}
            label="Dengan Catatan"
            value={loading ? "-" : stats.withNote}
            trend="up"
            trendValue="0"
            gradient="from-amber-500 to-amber-600"
            bgGradient="from-amber-50 to-amber-100"
          />
        </motion.div>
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
                  placeholder="Cari nama, telepon, email, atau alamat..."
                  className="w-full pl-11 pr-4 py-2.5 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={resetFilter}
              disabled={!search}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-xl border border-transparent hover:border-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </motion.div>

      {/* Table Card */}
      <motion.div variants={itemVariants}>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Daftar Pelanggan
                </h2>
                <p className="text-sm text-gray-500 mt-1 font-semibold">
                  {loading
                    ? "Memuat data..."
                    : `Menampilkan ${filtered.length} dari ${customers.length} pelanggan`}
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
              sortable={true}
              searchable={false}
              pagination={true}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              onView={handleView}
              onEdit={null}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </motion.div>

      {/* Modal Hapus */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
          >
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                  <Trash2 className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Hapus Data Pelanggan?
                  </h2>
                  <p className="text-sm text-gray-500">
                    Tindakan ini tidak dapat dibatalkan
                  </p>
                </div>
              </div>
              
              <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-700">
                  Data pelanggan{" "}
                  <span className="font-bold text-gray-900">
                    {deleteModal.name}
                  </span>{" "}
                  akan dihapus permanen dari sistem.
                </p>
              </div>

              <div className="flex justify-end gap-3">
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setDeleteModal(null)}
                  disabled={deleteLoading}
                >
                  Batal
                </Button>
                <Button
                  variant="danger"
                  size="md"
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

export default CustomerPage;
