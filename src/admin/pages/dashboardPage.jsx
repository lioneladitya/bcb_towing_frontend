// src/admin/pages/DashboardPage.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { io } from "socket.io-client";
import DataTable from "../components/Elements/dataTable";
import Alert from "../components/Elements/alertAdmin";
import Badge from "../components/Elements/badge";
import StatCard from "../components/Elements/statCard";
import {
  ShoppingCart,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  MapPin,
  Calendar,
  Activity,
  ArrowRight,
  Zap,
} from "lucide-react";
import { getDashboard } from "../../api/admin/dashboardApi";
import { getRecentOrders } from "../../api/admin/orderAdminApi";
import { Link } from "react-router-dom";

// 🔹 Recharts import
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// ✨ Enhanced Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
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
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
  hover: {
    scale: 1.02,
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
};

const activityItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    x: 20,
    transition: {
      duration: 0.2,
    },
  },
};

const pulseVariants = {
  initial: { scale: 1, opacity: 0.5 },
  animate: {
    scale: [1, 1.2, 1],
    opacity: [0.5, 0.8, 0.5],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const DashboardPage = () => {
  const [showAlert, setShowAlert] = useState(() => {
    return !sessionStorage.getItem("dashboardAlertShown");
  });

  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState(null);
  const [orders, setOrders] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [error, setError] = useState("");
  const [socket, setSocket] = useState(null);
  const [newOrderNotification, setNewOrderNotification] = useState(false);

  // 🔹 state untuk data grafik bulanan
  const [monthlyStats, setMonthlyStats] = useState([]);

  useEffect(() => {
    if (showAlert) {
      sessionStorage.setItem("dashboardAlertShown", "true");
    }
  }, [showAlert]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // 🔹 Socket Connection
  useEffect(() => {
    const s = io("http://localhost:3000", {
      transports: ["websocket"],
    });

    setSocket(s);

    s.on("connect", () => {
      console.log("✅ Socket connected:", s.id);
    });

    s.on("disconnect", () => {
      console.log("❌ Socket disconnected");
    });

    return () => {
      s.disconnect();
    };
  }, []);

  // 🔹 Socket Listeners
  useEffect(() => {
    if (!socket) return;

    const handleNewOrder = (o) => {
      console.log("🔔 order:new diterima:", o);

      setNewOrderNotification(true);
      setTimeout(() => setNewOrderNotification(false), 3000);

      // Add to Recent Activity
      setRecentActivity((prev) => {
        const customerName = o.customer_name || "Pelanggan tidak diketahui";

        const newItem = {
          action: "Pesanan baru dibuat",
          customer: customerName,
          time: "Baru saja",
          icon: ShoppingCart,
          color: "text-blue-600",
          isNew: true,
        };

        return [newItem, ...prev].slice(0, 5);
      });

      // Add to orders list
      setOrders((prev) => {
        const origin = o.origin_district_name || "-";
        const destination = o.destination_district_name || "-";
        const location = `${origin} → ${destination}`;
        const amount = `Rp ${Number(o.estimated_price || 0).toLocaleString(
          "id-ID"
        )}`;

        const newRow = {
          raw: o,
          id: o.id,
          customer: o.customer_name || "-",
          service: o.service_type || "-",
          location,
          insurance: "-",
          status: "Pending",
          statusVariant: "warning",
          amount,
          createdAt: o.created_at,
          updatedAt: o.updated_at,
          isNew: true,
        };

        return [newRow, ...prev].slice(0, 5);
      });
    };

    const handleUpdatedOrder = (o) => {
      console.log("🔔 order:updated diterima:", o);

      // Update recentActivity
      setRecentActivity((prev) => {
        let action = "Pesanan diperbarui";
        let icon = Activity;
        let color = "text-indigo-600";

        if (o.status === 2) {
          action = "Pesanan selesai";
          icon = CheckCircle;
          color = "text-green-600";
        } else if (o.status === 1) {
          action = "Pesanan dalam proses";
          icon = Clock;
          color = "text-blue-600";
        } else if (o.status === 3) {
          action = "Pesanan dibatalkan";
          icon = AlertCircle;
          color = "text-red-600";
        }

        const customerName = o.customer_name || "Pelanggan tidak diketahui";

        const newItem = {
          action,
          customer: customerName,
          time: "Baru saja",
          icon,
          color,
          isNew: true,
        };

        return [newItem, ...prev].slice(0, 5);
      });

      // Update orders table
      setOrders((prev) =>
        prev.map((row) => {
          if (row.id !== o.id) return row;

          let statusLabel = "Pending";
          let statusVariant = "warning";
          if (o.status === 2) {
            statusLabel = "Completed";
            statusVariant = "success";
          } else if (o.status === 1) {
            statusLabel = "In Progress";
            statusVariant = "info";
          } else if (o.status === 3) {
            statusLabel = "Cancelled";
            statusVariant = "danger";
          }

          return {
            ...row,
            status: statusLabel,
            statusVariant,
            updatedAt: o.updated_at,
          };
        })
      );
    };

    socket.on("order:new", handleNewOrder);
    socket.on("order:updated", handleUpdatedOrder);

    return () => {
      socket.off("order:new", handleNewOrder);
      socket.off("order:updated", handleUpdatedOrder);
    };
  }, [socket]);

  // 🔹 Load Dashboard Data
  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      try {
        setLoading(true);

        const [dashboardData, recentOrders] = await Promise.all([
          getDashboard(), // { overview, locations, serviceStats, monthlyStats }
          getRecentOrders(5),
        ]);

        if (cancelled) return;

        setOverview(dashboardData.overview);
        setMonthlyStats(dashboardData.monthlyStats || []);

        const mappedOrders = recentOrders.map((o) => {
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

          const insuranceValue = String(o.insurance_option || "").toLowerCase();
          const insurance = insuranceValue.includes("dengan") ? "Ya" : "Tidak";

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
            updatedAt: o.updated_at,
          };
        });

        setOrders(mappedOrders);

        const mappedActivity = recentOrders.slice(0, 5).map((o) => {
          let action = "Pesanan baru dibuat";
          let icon = ShoppingCart;
          let color = "text-blue-600";

          if (o.status === 2) {
            action = "Pesanan selesai";
            icon = CheckCircle;
            color = "text-green-600";
          } else if (o.status === 1) {
            action = "Pesanan dalam proses";
            icon = Clock;
            color = "text-indigo-600";
          } else if (o.status === 3) {
            action = "Pesanan dibatalkan";
            icon = AlertCircle;
            color = "text-red-600";
          }

          const customerName = o.customer_name || "Pelanggan tidak diketahui";

          const baseTime = o.updated_at || o.created_at;
          let timeLabel = "Baru saja";

          if (baseTime) {
            const t = new Date(baseTime);
            const now = new Date();
            const diffMs = now - t;
            const diffMin = Math.floor(diffMs / 60000);

            if (diffMin < 1) {
              timeLabel = "Baru saja";
            } else if (diffMin < 60) {
              timeLabel = `${diffMin} menit lalu`;
            } else {
              const diffHour = Math.floor(diffMin / 60);
              timeLabel = `${diffHour} jam lalu`;
            }
          }

          return {
            action,
            customer: customerName,
            time: timeLabel,
            icon,
            color,
          };
        });

        setRecentActivity(mappedActivity);
      } catch (err) {
        if (cancelled) return;
        console.error("Gagal load dashboard:", err);
        setError(err?.response?.data?.message || "Gagal memuat data dashboard");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      cancelled = true;
    };
  }, []);

  const o = overview || {};
  const ordersByStatus = o.ordersByStatus || {};

  const stats = [
    {
      icon: ShoppingCart,
      label: "Total Pesanan",
      value: (o.totalOrders ?? 0).toLocaleString("id-ID"),
      trend: "up",
      trendValue: "0",
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
    },
    {
      icon: Users,
      label: "Total Pelanggan",
      value: (o.totalCustomers ?? 0).toLocaleString("id-ID"),
      trend: "up",
      trendValue: "0",
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
    },
    {
      icon: DollarSign,
      label: "Total Pendapatan",
      value: `Rp ${Number(o.totalRevenue ?? 0).toLocaleString("id-ID")}`,
      trend: "up",
      trendValue: "0",
      gradient: "from-green-500 to-green-600",
      bgGradient: "from-green-50 to-green-100",
    },
    {
      icon: TrendingUp,
      label: "Pesanan Hari Ini",
      value: (o.todayOrders ?? 0).toLocaleString("id-ID"),
      trend: "up",
      trendValue: "0",
      gradient: "from-orange-500 to-orange-600",
      bgGradient: "from-orange-50 to-orange-100",
    },
  ];

  const todayStats = [
    {
      icon: CheckCircle,
      label: "Selesai",
      value: String(ordersByStatus["2"] ?? 0),
      color: "text-green-600",
      iconBg: "bg-green-500",
    },
    {
      icon: Clock,
      label: "Dalam Proses",
      value: String(ordersByStatus["1"] ?? 0),
      color: "text-blue-600",
      iconBg: "bg-blue-500",
    },
    {
      icon: AlertCircle,
      label: "Pending",
      value: String(ordersByStatus["0"] ?? 0),
      color: "text-amber-600",
      iconBg: "bg-amber-500",
    },
  ];

  const columns = [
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

  const formatDate = (date) =>
    new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);

  const formatTime = (date) =>
    new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);

  // 🔹 helper label bulan untuk chart
  const formatMonthShort = (value) => {
    if (!value) return "-";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "-";
    return d.toLocaleDateString("id-ID", { month: "short", year: "2-digit" });
  };

  const chartData = (monthlyStats || []).map((m) => ({
    monthLabel: formatMonthShort(m.month),
    revenue: Number(m.revenue || 0),
    orders: Number(m.orders || 0),
  }));

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6 relative"
    >
      {/* ✨ New Order Notification */}
      <AnimatePresence>
        {newOrderNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className="fixed top-20 right-6 z-50"
          >
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-2xl p-4 flex items-center gap-3 min-w-[300px]">
              <motion.div
                variants={pulseVariants}
                initial="initial"
                animate="animate"
                className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
              >
                <Zap className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <p
                  className="text-white font-bold text-sm"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Pesanan Baru Masuk!
                </p>
                <p
                  className="text-blue-100 text-xs font-medium"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Ada pesanan baru yang memerlukan perhatian
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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

        {showAlert && !error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Alert
              type="success"
              message="Selamat datang kembali! Dashboard berhasil dimuat."
              onClose={() => setShowAlert(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-gray-900"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Dashboard
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-500 mt-1 font-medium"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Selamat datang di BCB Towing Admin Panel
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3"
          >
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span
                className="text-sm font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {formatDate(currentTime)}
              </span>
            </div>
            <div className="h-5 w-px bg-gray-200" />
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5 text-blue-600" />
              <motion.span
                key={formatTime(currentTime)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-bold tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {formatTime(currentTime)}
              </motion.span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Today's Overview */}
      <motion.div variants={itemVariants}>
        <motion.div
          variants={cardVariants}
          whileHover="hover"
          className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-6 overflow-hidden relative"
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <motion.div
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="w-full h-full"
              style={{
                backgroundImage:
                  "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2
                  className="text-white font-bold text-lg mb-1"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Ringkasan Hari Ini
                </h2>
                <p
                  className="text-blue-100 text-sm font-medium"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Monitoring pesanan real-time
                </p>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Activity className="w-6 h-6 text-white/80" />
              </motion.div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {todayStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/95 backdrop-blur-sm rounded-xl p-5 hover:bg-white transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`${stat.iconBg} p-2.5 rounded-xl shadow-lg`}
                    >
                      <stat.icon
                        className="w-5 h-5 text-white"
                        strokeWidth={2.5}
                      />
                    </motion.div>
                    <div>
                      <p
                        className="text-gray-600 text-sm font-bold"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {stat.label}
                      </p>
                      <motion.p
                        key={stat.value}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-gray-900 text-2xl font-extrabold tabular-nums"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {loading ? "-" : stat.value}
                      </motion.p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <StatCard {...stat} value={loading ? "-" : stat.value} />
          </motion.div>
        ))}
      </motion.div>

      {/* 🔹 Chart Pendapatan & Pesanan Bulanan */}
      <motion.div variants={itemVariants}>
        <motion.div
          variants={cardVariants}
          whileHover="hover"
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2
                className="text-lg font-bold text-gray-900"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Tren Pendapatan & Jumlah Pesanan per Bulan
              </h2>
              <p
                className="text-xs text-gray-500 mt-1 font-medium"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Garis hijau menunjukkan total pendapatan (kiri), garis biru
                menunjukkan jumlah pesanan selesai (kanan).
              </p>
            </div>

            {/* Keterangan ringkas periode */}
            {chartData.length > 0 && (
              <div className="text-right">
                <p
                  className="text-[11px] text-gray-400 font-semibold"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Periode data:
                </p>
                <p
                  className="text-xs text-gray-700 font-bold"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {chartData[0].monthLabel} –{" "}
                  {chartData[chartData.length - 1].monthLabel}
                </p>
              </div>
            )}
          </div>

          {loading ? (
            <div className="h-64 bg-gray-100 rounded-xl animate-pulse" />
          ) : chartData.length === 0 ? (
            <p className="text-sm text-gray-500 font-medium">
              Belum ada data pendapatan bulanan.
            </p>
          ) : (
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartData}
                  margin={{ top: 10, right: 40, left: 0, bottom: 20 }}
                >
                  {/* Garis grid halus biar mudah baca */}
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />

                  {/* Label sumbu X jelas */}
                  <XAxis
                    dataKey="monthLabel"
                    tick={{ fontSize: 11 }}
                    tickMargin={10}
                  />

                  {/* Y kiri: pendapatan */}
                  <YAxis
                    yAxisId="left"
                    tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)} Jt`}
                    tick={{ fontSize: 11 }}
                  />

                  {/* Y kanan: jumlah pesanan */}
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tickFormatter={(v) => `${v}x`}
                    tick={{ fontSize: 11 }}
                  />

                  {/* Tooltip custom yang jelas */}
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      borderColor: "#E5E7EB",
                      boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
                    }}
                    labelStyle={{
                      fontSize: 12,
                      fontWeight: 600,
                      marginBottom: 4,
                    }}
                    formatter={(value, name) =>
                      name === "Pendapatan"
                        ? [
                            `Rp ${Number(value).toLocaleString("id-ID")}`,
                            "Pendapatan",
                          ]
                        : [`${value} pesanan`, "Jumlah Pesanan"]
                    }
                    labelFormatter={(label) => `Bulan: ${label}`}
                  />

                  {/* Legend dengan keterangan satuan */}
                  <Legend
                    formatter={(value) =>
                      value === "Pendapatan"
                        ? "Pendapatan (Rp)"
                        : "Jumlah Pesanan (x)"
                    }
                    wrapperStyle={{ fontSize: 11 }}
                  />

                  {/* Garis pendapatan */}
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    name="Pendapatan"
                    stroke="#16A34A"
                    strokeWidth={2.5}
                    dot={{ r: 4, strokeWidth: 1.5, stroke: "#fff" }}
                    activeDot={{ r: 6 }}
                  />

                  {/* Garis jumlah pesanan */}
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="orders"
                    name="Jumlah Pesanan"
                    stroke="#2563EB"
                    strokeWidth={2.5}
                    dot={{ r: 4, strokeWidth: 1.5, stroke: "#fff" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <motion.div
            variants={cardVariants}
            whileHover="hover"
            className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Pesanan Terbaru
                </h2>
                <p
                  className="text-sm text-gray-500 mt-1 font-medium"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  5 pesanan pelanggan terakhir
                </p>
              </div>
              <Link
                to="/admin/orders"
                className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-bold transition-colors group"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Lihat Semua
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </Link>
            </div>
            <div className="p-6">
              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                      className="h-16 bg-gray-100 rounded-xl"
                    />
                  ))}
                </div>
              ) : orders.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p
                    className="text-sm text-gray-500 font-bold"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Belum ada pesanan terbaru
                  </p>
                  <p
                    className="text-xs text-gray-400 mt-1 font-medium"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Pesanan akan muncul di sini setelah pelanggan membuat
                    pesanan
                  </p>
                </motion.div>
              ) : (
                <DataTable
                  columns={columns}
                  data={orders}
                  striped={true}
                  sortable={false}
                  searchable={false}
                  pagination={false}
                />
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <motion.div
            variants={cardVariants}
            whileHover="hover"
            className="bg-white rounded-2xl shadow-sm border border-gray-200 sticky top-6 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200">
              <h2
                className="text-lg font-bold text-gray-900"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Aktivitas Terbaru
              </h2>
              <p
                className="text-xs text-gray-500 mt-1 font-semibold flex items-center gap-1"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-green-500 rounded-full"
                />
                Update langsung
              </p>
            </div>
            <div className="p-4 space-y-2 max-h-[500px] overflow-y-auto scrollbar-thin">
              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                      className="flex items-start gap-3 p-3"
                    >
                      <div className="w-10 h-10 bg-gray-200 rounded-xl" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4" />
                        <div className="h-3 bg-gray-100 rounded w-1/2" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : recentActivity.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p
                    className="text-sm text-gray-500 font-bold"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Belum ada aktivitas
                  </p>
                  <p
                    className="text-xs text-gray-400 mt-1 font-medium"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Aktivitas akan muncul di sini
                  </p>
                </motion.div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={`${activity.customer}-${index}`}
                      variants={activityItemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      whileHover={{ scale: 1.02, x: 5 }}
                      className={`flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all cursor-pointer ${
                        activity.isNew
                          ? "bg-blue-50 border-2 border-blue-200"
                          : ""
                      }`}
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className={`p-2.5 rounded-xl ${
                          activity.color.includes("green")
                            ? "bg-green-50"
                            : activity.color.includes("blue")
                            ? "bg-blue-50"
                            : activity.color.includes("indigo")
                            ? "bg-indigo-50"
                            : "bg-red-50"
                        }`}
                      >
                        <activity.icon
                          className={`w-4.5 h-4.5 ${activity.color}`}
                          strokeWidth={2.5}
                        />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm font-bold text-gray-900 truncate"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {activity.action}
                        </p>
                        <p
                          className="text-xs text-gray-600 truncate font-semibold"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {activity.customer}
                        </p>
                        <p
                          className="text-xs text-gray-400 mt-1.5 flex items-center gap-1 font-medium"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          <Clock className="w-3 h-3" />
                          {activity.time}
                        </p>
                      </div>
                      {activity.isNew && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="px-2 py-1 bg-blue-600 text-white text-xs font-bold rounded-full"
                        >
                          NEW
                        </motion.span>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
