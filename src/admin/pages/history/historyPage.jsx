// src/admin/pages/history/historyPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import DataTable from "../../components/Elements/dataTable";
import Badge from "../../components/Elements/badge";
import Alert from "../../components/Elements/alertAdmin";
import { getOrders } from "../../../api/admin/orderAdminApi";
import { MapPin, Search, RefreshCcw, History } from "lucide-react";

const HistoryPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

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

  useEffect(() => {
    loadCompletedOrders();

    // Auto-refresh setiap 30 detik untuk data real-time
    const interval = setInterval(() => {
      loadCompletedOrders();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Filter dengan search
  useEffect(() => {
    let result = [...orders];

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
  }, [orders, search]);

  const handleView = (row) => {
    navigate(`/admin/orders/${row.id}`);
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
            <Alert type="error" message={error} onClose={() => setError("")} />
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
        <motion.div
          className="flex items-center gap-3 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3"
          whileHover={{ boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
        >
          <History className="w-5 h-5 text-green-600" />
          <div>
            <p
              className="text-xs text-gray-500 font-semibold"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Total Selesai
            </p>
            <motion.p
              className="text-lg font-bold text-green-600 tabular-nums"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              key={loading ? "loading" : orders.length}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {loading ? "-" : orders.length}
            </motion.p>
          </div>
        </motion.div>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-5"
        variants={itemVariants}
        whileHover={{ boxShadow: "0 4px 15px -3px rgba(0, 0, 0, 0.1)" }}
      >
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari pelanggan, layanan, atau lokasi..."
                className="w-full pl-11 pr-4 py-2.5 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              />
            </div>
          </div>

          <motion.button
            onClick={loadCompletedOrders}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-xl border border-transparent hover:border-gray-200 transition-all"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            Refresh
          </motion.button>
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
                Daftar Riwayat
              </h2>
              <p
                className="text-sm text-gray-500 mt-1 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {loading
                  ? "Memuat data..."
                  : `Menampilkan ${filtered.length} pesanan selesai`}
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
              showEditButton={false}
              showDeleteButton={false}
            />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HistoryPage;
