// src/admin/pages/OrderDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  User,
  Truck,
  DollarSign,
  Shield,
  Navigation,
  Package,
  Phone,
  Mail,
  ArrowLeft,
  Calendar,
  Hash,
} from "lucide-react";
import Badge from "../../components/Elements/badge";
import Alert from "../../components/Elements/alertAdmin";
import { getOrderById } from "../../../api/admin/orderAdminApi";
import customerGuestAdminApi from "../../../api/admin/customerGuestAdminApi";

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [customerData, setCustomerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadOrderDetail();
  }, [id]);

  const loadOrderDetail = async () => {
    try {
      setLoading(true);
      const data = await getOrderById(id);

      let statusLabel = "Pending";
      let statusVariant = "warning";

      switch (data.status) {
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

      const customerName = data.customer_name || "-";
      const serviceName = data.service_type || "-";

      let insurance = "Tidak";
      const insuranceValue = String(data.insurance_option || "").toLowerCase();

      if (
        insuranceValue.includes("dengan") ||
        insuranceValue.includes("yes") ||
        insuranceValue === "true" ||
        data.insurance_option === true ||
        data.insurance_option === 1
      ) {
        insurance = "Ya";
      }

      const amount = `Rp ${Number(data.estimated_price || 0).toLocaleString(
        "id-ID"
      )}`;

      setOrder({
        raw: data,
        id: data.id,
        orderCode: data.order_code, // KODE PESANAN
        customer: customerName,
        service: serviceName,
        insurance,
        status: statusLabel,
        statusVariant,
        amount,
        createdAt: data.created_at,
      });

      // Fetch customer details
      if (data.customer_guest_id) {
        await loadCustomerData(data.customer_guest_id);
      }
    } catch (err) {
      console.error("Gagal load order detail:", err);
      setError(err?.response?.data?.message || "Gagal memuat detail pesanan");
    } finally {
      setLoading(false);
    }
  };

  const loadCustomerData = async (customerId) => {
    try {
      const response = await customerGuestAdminApi.getById(customerId);

      if (response.data?.success) {
        setCustomerData(response.data.data);
      }
    } catch (err) {
      console.error("Gagal load customer data:", err);
    }
  };

  const formatRupiah = (num) =>
    `Rp ${Number(num || 0).toLocaleString("id-ID")}`;

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatFullLocation = (type) => {
    if (!order) return "-";
    const parts = [];

    if (type === "origin") {
      if (order.raw?.origin_village_name)
        parts.push(order.raw.origin_village_name);
      if (order.raw?.origin_subdistrict_name)
        parts.push(order.raw.origin_subdistrict_name);
      if (order.raw?.origin_district_name)
        parts.push(order.raw.origin_district_name);
      if (order.raw?.origin_province_name)
        parts.push(order.raw.origin_province_name);
    } else {
      if (order.raw?.destination_village_name)
        parts.push(order.raw.destination_village_name);
      if (order.raw?.destination_subdistrict_name)
        parts.push(order.raw.destination_subdistrict_name);
      if (order.raw?.destination_district_name)
        parts.push(order.raw.destination_district_name);
      if (order.raw?.destination_province_name)
        parts.push(order.raw.destination_province_name);
    }

    return parts.length > 0 ? parts.join(", ") : "-";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 mx-auto"></div>
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent absolute top-0 left-1/2 -translate-x-1/2"></div>
          </div>
          <p
            className="mt-6 text-gray-600 font-semibold text-lg"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Memuat detail pesanan...
          </p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="space-y-6">
        <Alert
          type="error"
          message={error || "Data pesanan tidak ditemukan"}
          onClose={() => navigate("/admin/orders")}
        />
        <motion.button
          onClick={() => navigate("/admin/orders")}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Daftar Pesanan
        </motion.button>
      </div>
    );
  }

  const originLocation = formatFullLocation("origin");
  const destinationLocation = formatFullLocation("destination");

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button
          onClick={() => navigate("/admin/orders")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span
            className="text-sm font-semibold"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Kembali ke Daftar Pesanan
          </span>
        </button>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
      >
        <div>
          <h1
            className="text-2xl font-bold text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Detail Pesanan {order.id}
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <Hash className="w-4 h-4 text-gray-400" />
            <p
              className="text-sm text-gray-600 font-semibold"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Kode Pesanan:{" "}
              <span className="text-blue-600 font-bold">{order.orderCode}</span>
            </p>
          </div>
        </div>
        <Badge variant={order.statusVariant} className="text-sm px-4 py-2">
          {order.status}
        </Badge>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Order Code Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200 p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <p
              className="text-xs font-semibold text-blue-700 uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Kode Pesanan
            </p>
            <Hash className="w-4 h-4 text-blue-600" />
          </div>
          <p
            className="text-sm font-bold text-blue-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {order.orderCode}
          </p>
        </motion.div>

        {/* Customer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <p
              className="text-xs font-semibold text-gray-500 uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Pelanggan
            </p>
            <User className="w-4 h-4 text-purple-600" />
          </div>
          <p
            className="text-sm font-bold text-gray-900 truncate"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
            title={order.customer}
          >
            {order.customer}
          </p>
        </motion.div>

        {/* Service */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <p
              className="text-xs font-semibold text-gray-500 uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Layanan
            </p>
            <Package className="w-4 h-4 text-green-600" />
          </div>
          <p
            className="text-sm font-bold text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {order.service}
          </p>
        </motion.div>

        {/* Amount */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <p
              className="text-xs font-semibold text-gray-500 uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Total Biaya
            </p>
            <DollarSign className="w-4 h-4 text-blue-600" />
          </div>
          <p
            className="text-lg font-bold text-blue-600"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {order.amount}
          </p>
        </motion.div>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <p
              className="text-xs font-semibold text-gray-500 uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Tanggal
            </p>
            <Calendar className="w-4 h-4 text-orange-600" />
          </div>
          <p
            className="text-xs font-semibold text-gray-700"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {formatDate(order.createdAt)}
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-lg border border-gray-200"
        >
          <div className="px-6 py-4 border-b border-gray-200">
            <h2
              className="text-base font-bold text-gray-900 flex items-center gap-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <User className="w-5 h-5 text-purple-600" />
              Informasi Pelanggan
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td
                    className="px-6 py-4 text-xs font-bold text-gray-500 uppercase w-1/3"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <User className="w-3.5 h-3.5 inline mr-1" />
                    Nama Lengkap
                  </td>
                  <td
                    className="px-6 py-4 text-sm font-bold text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {order.customer}
                  </td>
                </tr>
                <tr>
                  <td
                    className="px-6 py-4 text-xs font-bold text-gray-500 uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <Phone className="w-3.5 h-3.5 inline mr-1" />
                    Nomor Telepon
                  </td>
                  <td
                    className="px-6 py-4 text-sm font-bold text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {customerData?.phone || "-"}
                  </td>
                </tr>
                <tr>
                  <td
                    className="px-6 py-4 text-xs font-bold text-gray-500 uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <Mail className="w-3.5 h-3.5 inline mr-1" />
                    Email
                  </td>
                  <td
                    className="px-6 py-4 text-sm font-bold text-gray-900 break-all"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {customerData?.email || "-"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Service Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-lg border border-gray-200"
        >
          <div className="px-6 py-4 border-b border-gray-200">
            <h2
              className="text-base font-bold text-gray-900 flex items-center gap-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <Package className="w-5 h-5 text-green-600" />
              Detail Layanan
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td
                    className="px-6 py-4 text-xs font-bold text-gray-500 uppercase w-1/3"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Jenis Layanan
                  </td>
                  <td
                    className="px-6 py-4 text-sm font-bold text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {order.service}
                  </td>
                </tr>
                {order.raw?.vehicle_type && (
                  <tr>
                    <td
                      className="px-6 py-4 text-xs font-bold text-gray-500 uppercase"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <Truck className="w-3.5 h-3.5 inline mr-1" />
                      Tipe Kendaraan
                    </td>
                    <td
                      className="px-6 py-4 text-sm font-bold text-gray-900"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {order.raw.vehicle_type}
                    </td>
                  </tr>
                )}
                <tr>
                  <td
                    className="px-6 py-4 text-xs font-bold text-gray-500 uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <Shield className="w-3.5 h-3.5 inline mr-1" />
                    Asuransi
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-bold ${
                        order.insurance === "Ya"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {order.insurance === "Ya"
                        ? "✓ Dengan Asuransi"
                        : "Tanpa Asuransi"}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Route Information - Full Width */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="bg-white rounded-lg border border-gray-200"
      >
        <div className="px-6 py-4 border-b border-gray-200">
          <h2
            className="text-base font-bold text-gray-900 flex items-center gap-2"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <MapPin className="w-5 h-5 text-orange-600" />
            Rute Perjalanan
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td
                  className="px-6 py-4 text-xs font-bold text-gray-500 uppercase w-1/4"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <Navigation className="w-3.5 h-3.5 inline mr-1 text-green-600" />
                  Titik Penjemputan
                </td>
                <td className="px-6 py-4">
                  <p
                    className="text-sm font-bold text-gray-900 mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {originLocation}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {order.raw?.origin_village_name && (
                      <span className="text-xs px-2 py-0.5 bg-green-100 text-green-800 rounded font-semibold">
                        Kel. {order.raw.origin_village_name}
                      </span>
                    )}
                    {order.raw?.origin_subdistrict_name && (
                      <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded font-semibold">
                        Kec. {order.raw.origin_subdistrict_name}
                      </span>
                    )}
                    {order.raw?.origin_district_name && (
                      <span className="text-xs px-2 py-0.5 bg-green-100 text-green-600 rounded font-semibold">
                        Kab. {order.raw.origin_district_name}
                      </span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td
                  className="px-6 py-4 text-xs font-bold text-gray-500 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <MapPin className="w-3.5 h-3.5 inline mr-1 text-red-600" />
                  Tujuan Pengantaran
                </td>
                <td className="px-6 py-4">
                  <p
                    className="text-sm font-bold text-gray-900 mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {destinationLocation}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {order.raw?.destination_village_name && (
                      <span className="text-xs px-2 py-0.5 bg-red-100 text-red-800 rounded font-semibold">
                        Kel. {order.raw.destination_village_name}
                      </span>
                    )}
                    {order.raw?.destination_subdistrict_name && (
                      <span className="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded font-semibold">
                        Kec. {order.raw.destination_subdistrict_name}
                      </span>
                    )}
                    {order.raw?.destination_district_name && (
                      <span className="text-xs px-2 py-0.5 bg-red-100 text-red-600 rounded font-semibold">
                        Kab. {order.raw.destination_district_name}
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Payment Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-lg border border-gray-200"
      >
        <div className="px-6 py-4 border-b border-gray-200">
          <h2
            className="text-base font-bold text-gray-900 flex items-center gap-2"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <DollarSign className="w-5 h-5 text-blue-600" />
            Rincian Pembayaran
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span
                className="text-sm text-gray-600 font-medium"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Biaya Layanan
              </span>
              <span
                className="text-sm font-bold text-gray-900"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {formatRupiah(order.raw?.estimated_price || 0)}
              </span>
            </div>
            {order.insurance === "Ya" && (
              <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <span
                  className="text-sm text-gray-600 font-medium flex items-center gap-1.5"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <Shield className="w-3.5 h-3.5 text-green-600" />
                  Biaya Asuransi
                </span>
                <span
                  className="text-sm font-bold text-green-600"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Termasuk
                </span>
              </div>
            )}
            <div className="pt-3">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="flex justify-between items-center">
                  <span
                    className="text-sm font-bold text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Total Pembayaran
                  </span>
                  <span
                    className="text-xl font-bold text-blue-600"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {order.amount}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default OrderDetailPage;
