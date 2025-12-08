// src/admin/pages/customer/CustomerDetailPage.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  FileText,
  Package,
  Clock,
  MessageSquare,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Star,
} from "lucide-react";
import customerGuestAdminApi from "../../../api/admin/customerGuestAdminApi";
import Alert from "../../components/Elements/alertAdmin";
import Button from "../../components/Elements/buttonAdmin";

const CustomerDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load customer detail
  useEffect(() => {
    const loadCustomer = async () => {
      try {
        setLoading(true);
        const res = await customerGuestAdminApi.getById(id);
        const data = res.data?.data || res.data;
        setCustomer(data);
      } catch (err) {
        console.error("Error loading customer:", err);
        setError(err?.response?.data?.message || "Gagal memuat data pelanggan");
      } finally {
        setLoading(false);
      }
    };

    loadCustomer();
  }, [id]);

  // Show success message from navigation state
  useEffect(() => {
    if (location.state?.success) {
      setSuccess(location.state.success);
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <div className="absolute inset-0 bg-blue-100 rounded-2xl animate-pulse"></div>
            <div className="absolute inset-2 bg-blue-600 rounded-xl animate-spin" style={{ animationDuration: '3s' }}></div>
            <div className="absolute inset-4 bg-white rounded-lg"></div>
          </div>
          <p className="text-sm font-semibold text-gray-900">Memuat data pelanggan</p>
          <p className="text-xs text-gray-500 mt-1">Harap tunggu...</p>
        </div>
      </div>
    );
  }

  if (error && !customer) {
    return (
      <div className="max-w-2xl mx-auto mt-12">
        <Alert type="error" message={error} />
        <div className="text-center mt-8">
          <Button variant="secondary" onClick={() => navigate("/admin/customers")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali
          </Button>
        </div>
      </div>
    );
  }

  const initial = customer?.name
    ? customer.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const daysSinceRegistration = customer?.created_at
    ? Math.floor((new Date() - new Date(customer.created_at)) / (1000 * 60 * 60 * 24))
    : 0;

  const isLoyal = customer?.order_count > 5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6 pb-8"
    >
      {/* Alerts */}
      {error && <Alert type="error" message={error} onClose={() => setError("")} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess("")} />}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/admin/customers")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group"
          >
            <div className="w-9 h-9 rounded-xl bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="text-sm font-semibold">Kembali</span>
          </motion.button>
          <div className="h-8 w-px bg-gray-200"></div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Detail Pelanggan</h1>
            <p className="text-sm text-gray-500">Informasi lengkap pelanggan</p>
          </div>
        </div>
      </div>

      {/* Hero Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl shadow-2xl"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full -ml-40 -mb-40"></div>
        </div>

        <div className="relative p-8">
          <div className="flex flex-col lg:flex-row items-start gap-8">
            {/* Avatar & Basic Info */}
            <div className="flex items-start gap-6 flex-1">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="relative flex-shrink-0"
              >
                <div className="w-28 h-28 rounded-2xl bg-white/20 backdrop-blur-md border-2 border-white/30 flex items-center justify-center text-white text-3xl font-bold shadow-2xl">
                  {initial}
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center border-4 border-blue-600 shadow-xl"
                >
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </motion.div>
                {isLoyal && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center border-4 border-blue-600 shadow-xl"
                  >
                    <Star className="w-5 h-5 text-white fill-white" />
                  </motion.div>
                )}
              </motion.div>

              <div className="flex-1 min-w-0">
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl lg:text-4xl font-bold text-white mb-3 tracking-tight"
                >
                  {customer?.name || "-"}
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap items-center gap-3 mb-5"
                >
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/20">
                    <User className="w-3.5 h-3.5 text-blue-200" />
                    <span className="text-sm font-medium text-white">ID #{customer?.id}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/20">
                    <Calendar className="w-3.5 h-3.5 text-blue-200" />
                    <span className="text-sm font-medium text-white">{daysSinceRegistration} hari bergabung</span>
                  </div>
                  {isLoyal && (
                    <div className="flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-amber-400/30">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span className="text-sm font-bold text-amber-100">Loyal Customer</span>
                    </div>
                  )}
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-wrap gap-3"
                >
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={`tel:${customer?.phone}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-blue-600 text-sm font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    Telepon Sekarang
                  </motion.a>
                  {customer?.email && customer.email !== "-" && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={`mailto:${customer.email}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm text-white text-sm font-bold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
                    >
                      <Mail className="w-4 h-4" />
                      Kirim Email
                    </motion.a>
                  )}
                </motion.div>
              </div>
            </div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex lg:flex-col gap-4"
            >
              {/* Orders Count */}
              <div className="relative group">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur group-hover:blur-md transition-all"></div>
                <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 min-w-[140px] hover:bg-white/15 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <Package className="w-5 h-5 text-white/80" />
                    <TrendingUp className="w-4 h-4 text-green-300" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">
                    {customer?.order_count || 0}
                  </div>
                  <div className="text-xs font-semibold text-white/70 uppercase tracking-wide">
                    Total Pesanan
                  </div>
                </div>
              </div>

              {/* Days Since Registration */}
              <div className="relative group">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur group-hover:blur-md transition-all"></div>
                <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 min-w-[140px] hover:bg-white/15 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <Calendar className="w-5 h-5 text-white/80" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">
                    {daysSinceRegistration}
                  </div>
                  <div className="text-xs font-semibold text-white/70 uppercase tracking-wide">
                    Hari Bergabung
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Informasi Kontak</h3>
          </div>

          {/* Phone Card */}
          <motion.a
            href={`tel:${customer?.phone}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group block relative overflow-hidden bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-50 to-emerald-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Nomor Telepon
                </div>
                <div className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  {customer?.phone || "-"}
                </div>
                <div className="text-xs text-green-600 font-semibold mt-1">
                  Klik untuk menelepon →
                </div>
              </div>
            </div>
          </motion.a>

          {/* Email Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="group block relative overflow-hidden bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Alamat Email
                </div>
                {customer?.email && customer.email !== "-" ? (
                  <>
                    <a
                      href={`mailto:${customer.email}`}
                      className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors break-all block"
                    >
                      {customer.email}
                    </a>
                    <div className="text-xs text-blue-600 font-semibold mt-1">
                      Klik untuk mengirim email →
                    </div>
                  </>
                ) : (
                  <div className="text-gray-400 italic">Email tidak tersedia</div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Informasi Tambahan</h3>
          </div>

          {/* Pickup Date */}
          {customer?.pickup_date && (
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-50 to-violet-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Tanggal Pickup
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {new Date(customer.pickup_date).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                  <div className="text-xs text-purple-600 font-semibold mt-1">
                    {new Date(customer.pickup_date).toLocaleDateString("id-ID", {
                      weekday: "long",
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Registration Date */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="group relative overflow-hidden bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-50 to-slate-100 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-600 to-slate-700 flex items-center justify-center shadow-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Terdaftar Sejak
                </div>
                <div className="text-lg font-bold text-gray-900">
                  {customer?.created_at
                    ? new Date(customer.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "-"}
                </div>
                <div className="text-xs text-gray-500 font-semibold mt-1">
                  {customer?.created_at
                    ? `Pukul ${new Date(customer.created_at).toLocaleTimeString("id-ID", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })} WIB`
                    : ""}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Address Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.01 }}
        className="group relative overflow-hidden bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl transition-all"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-red-50 to-orange-50 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-lg">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Alamat Lengkap</h3>
              <p className="text-xs text-gray-500 font-medium">Lokasi pengiriman utama</p>
            </div>
          </div>
          <p className="text-gray-900 font-medium text-lg leading-relaxed pl-1">
            {customer?.address || "-"}
          </p>
        </div>
      </motion.div>

      {/* Note Section */}
      {customer?.note && customer.note !== "-" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.01 }}
          className="group relative overflow-hidden bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl border-l-4 border-amber-400 p-8 shadow-sm hover:shadow-xl transition-all"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-amber-100/50 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center shadow-lg">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Catatan Tambahan</h3>
                <p className="text-xs text-amber-600 font-medium">Catatan dari pelanggan</p>
              </div>
            </div>
            <p className="text-gray-700 font-medium italic text-lg leading-relaxed pl-1">
              "{customer.note}"
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default CustomerDetailPage;
