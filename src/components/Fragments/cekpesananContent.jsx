import React, { useState, useEffect } from "react";
import {
  FaSearch,
  FaTruck,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaMapMarkerAlt,
  FaPhone,
  FaUser,
  FaCar,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaInfoCircle,
  FaBox,
} from "react-icons/fa";
import BackgroundBlob from "../Elements/Background/BackgroundBlob";
import orderApi from "../../api/landing/orderApi";

// Motion Wrapper Component
const MotionWrapper = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
    >
      {children}
    </div>
  );
};

const CekPesanan = () => {
  const [searchMode, setSearchMode] = useState("name"); // "name" | "code"
  const [query, setQuery] = useState("");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");
    setOrders([]);

    const q = query.trim();
    if (!q) {
      setError(
        searchMode === "name"
          ? "Silakan masukkan nama pemesan terlebih dahulu."
          : "Silakan masukkan kode pesanan terlebih dahulu."
      );
      return;
    }

    try {
      setLoading(true);

      const params =
        searchMode === "name" ? { customer_name: q } : { order_code: q }; // BUTUH dukungan di backend

      const res = await orderApi.get(params);

      if (res.data?.success && res.data?.data?.length) {
        setOrders(res.data.data);
      } else {
        setError(
          searchMode === "name"
            ? "Pesanan dengan nama tersebut tidak ditemukan. Silakan periksa kembali atau hubungi customer service."
            : "Pesanan dengan kode tersebut tidak ditemukan. Silakan periksa kembali atau hubungi customer service."
        );
      }
    } catch (err) {
      console.error(err);
      setError(
        "Terjadi kesalahan saat mengambil data pesanan. Silakan coba lagi."
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusConfig = (status) => {
    const configs = {
      completed: {
        label: "Selesai",
        color: "text-green-600",
        bg: "bg-green-50",
        borderColor: "border-green-200",
        icon: FaCheckCircle,
        gradient: "from-green-500 to-green-600",
      },
      in_progress: {
        label: "Dalam Perjalanan",
        color: "text-blue-600",
        bg: "bg-blue-50",
        borderColor: "border-blue-200",
        icon: FaTruck,
        gradient: "from-blue-500 to-blue-600",
      },
      pending: {
        label: "Menunggu Driver",
        color: "text-yellow-600",
        bg: "bg-yellow-50",
        borderColor: "border-yellow-200",
        icon: FaClock,
        gradient: "from-yellow-500 to-yellow-600",
      },
      cancelled: {
        label: "Dibatalkan",
        color: "text-red-600",
        bg: "bg-red-50",
        borderColor: "border-red-200",
        icon: FaTimesCircle,
        gradient: "from-red-500 to-red-600",
      },
    };
    return configs[status] || configs.pending;
  };

  // Helper untuk format lokasi secara human-readable (pakai nama hasil JOIN)
  const formatLocation = (order, type) => {
    if (type === "origin") {
      if (order.origin_village_name && order.origin_subdistrict_name) {
        return `${order.origin_village_name}, ${order.origin_subdistrict_name}`;
      }
      if (order.origin_district_name && order.origin_province_name) {
        return `${order.origin_district_name}, ${order.origin_province_name}`;
      }
      if (order.origin_district_name) return order.origin_district_name;
      if (order.origin_province_name) return order.origin_province_name;
      return "-";
    }

    if (type === "destination") {
      if (
        order.destination_village_name &&
        order.destination_subdistrict_name
      ) {
        return `${order.destination_village_name}, ${order.destination_subdistrict_name}`;
      }
      if (order.destination_district_name && order.destination_province_name) {
        return `${order.destination_district_name}, ${order.destination_province_name}`;
      }
      if (order.destination_district_name) {
        return order.destination_district_name;
      }
      if (order.destination_province_name) {
        return order.destination_province_name;
      }
      return "-";
    }

    return "-";
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <BackgroundBlob />

      <div className="relative z-10 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <MotionWrapper delay={0}>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-sm">
                <FaBox className="w-4 h-4" />
                CEK PESANAN
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                Cek Status <span className="text-blue-600">Pesanan</span>
              </h1>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full" />
              <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
                Lacak pesanan derek kendaraan Anda menggunakan{" "}
                {searchMode === "name"
                  ? "nama pemesan"
                  : "kode pesanan yang tercantum di halaman konfirmasi."}
              </p>
            </div>
          </MotionWrapper>

          {/* Search Section */}
          <MotionWrapper delay={200}>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-md border border-white/60 mb-8">
              {/* Toggle mode */}
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => {
                    setSearchMode("name");
                    setQuery("");
                    setOrders([]);
                    setError("");
                  }}
                  className={`flex-1 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                    searchMode === "name"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
                  }`}
                >
                  Cari berdasarkan Nama
                </button>
                <button
                  onClick={() => {
                    setSearchMode("code");
                    setQuery("");
                    setOrders([]);
                    setError("");
                  }}
                  className={`flex-1 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                    searchMode === "code"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
                  }`}
                >
                  Cari berdasarkan Kode
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-3 text-base">
                    {searchMode === "name"
                      ? "Masukkan Nama Pemesan"
                      : "Masukkan Kode Pesanan"}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={
                        searchMode === "name"
                          ? "Contoh: Ahmad Wijaya"
                          : "Contoh: BCB000088XI"
                      }
                      className={`w-full px-6 py-4 pr-14 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-lg bg-white/70 ${
                        searchMode === "code" ? "uppercase tracking-widest" : ""
                      }`}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          handleSearch();
                        }
                      }}
                    />
                    <FaSearch className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
                  </div>
                </div>

                <button
                  onClick={handleSearch}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 disabled:opacity-50 shadow-md hover:shadow-xl transform hover:scale-[1.02]"
                >
                  {loading ? "Mencari..." : "Cek Pesanan"}
                </button>
              </div>

              {/* Info */}
              <div className="mt-6 p-5 bg-blue-50 rounded-2xl flex items-start gap-3 border border-blue-100">
                <FaInfoCircle className="text-blue-600 text-xl mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-700">
                  {searchMode === "name" ? (
                    <>
                      <p className="font-semibold text-gray-900 mb-2">
                        Tips pencarian:
                      </p>
                      <ul className="space-y-1 text-gray-600">
                        <li>
                          • Gunakan nama lengkap sesuai saat melakukan
                          pemesanan.
                        </li>
                        <li>
                          • Jika ada beberapa pesanan, semua akan ditampilkan.
                        </li>
                        <li>
                          • Hubungi customer service jika kesulitan menemukan
                          pesanan.
                        </li>
                      </ul>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-gray-900 mb-2">
                        Cara menemukan kode:
                      </p>
                      <ul className="space-y-1 text-gray-600">
                        <li>
                          • Lihat di halaman konfirmasi setelah membuat pesanan.
                        </li>
                        <li>
                          • Cek pesan WhatsApp / SMS / email yang kami kirimkan.
                        </li>
                        <li>
                          • Kode biasanya berbentuk kombinasi huruf & angka,
                          misalnya BCB000088XI.
                        </li>
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Error Message */}
          {error && (
            <MotionWrapper delay={0}>
              <div className="mb-8 bg-red-50/80 border-l-4 border-red-500 p-5 rounded-2xl shadow-sm">
                <div className="flex items-center gap-3">
                  <FaTimesCircle className="text-red-500 text-xl flex-shrink-0" />
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            </MotionWrapper>
          )}

          {/* Orders List */}
          {orders.length > 0 && (
            <MotionWrapper delay={100}>
              <div className="space-y-8">
                {orders.map((order) => {
                  const statusCfg = getStatusConfig(order.status);

                  return (
                    <div
                      key={order.id}
                      className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300"
                    >
                      {/* HEADER STATUS */}
                      <div className="text-center mb-10">
                        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                          {React.createElement(statusCfg.icon, {
                            className: "text-4xl " + statusCfg.color,
                          })}
                        </div>
                        <h3 className="font-bold text-3xl text-gray-800 mb-2">
                          {statusCfg.label}
                        </h3>
                        <p className="text-gray-500">
                          Pesanan atas nama{" "}
                          <span className="font-semibold">
                            {order.customer_name || "-"}
                          </span>
                        </p>
                        {order.order_code && (
                          <p className="text-xs text-gray-400 mt-1 tracking-[0.25em]">
                            {order.order_code}
                          </p>
                        )}
                      </div>

                      {/* RINGKASAN RUTE & LAYANAN */}
                      <div className="space-y-6 p-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border-2 border-gray-100 mb-8">
                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="font-semibold text-gray-600">
                            Rute Pengiriman
                          </span>
                          <span className="font-bold text-gray-800 text-right">
                            {formatLocation(order, "origin")} →{" "}
                            {formatLocation(order, "destination")}
                          </span>
                        </div>

                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="font-semibold text-gray-600">
                            Jenis Kendaraan
                          </span>
                          <span className="font-bold text-gray-800 text-right">
                            {order.vehicle_type || "-"}
                          </span>
                        </div>

                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="font-semibold text-gray-600">
                            Jenis Layanan
                          </span>
                          <span className="font-bold text-gray-800 text-right">
                            {order.service_type || "-"}
                          </span>
                        </div>

                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="font-semibold text-gray-600">
                            Status Pesanan
                          </span>
                          <span
                            className={`font-bold text-right ${statusCfg.color}`}
                          >
                            {statusCfg.label}
                          </span>
                        </div>

                        {order.created_at && (
                          <div className="flex justify-between items-center py-3">
                            <span className="font-semibold text-gray-600">
                              Tanggal Pemesanan
                            </span>
                            <span className="font-medium text-gray-800 text-right">
                              {new Date(order.created_at).toLocaleString(
                                "id-ID"
                              )}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* INFORMASI PEMESAN */}
                      <h4 className="font-bold text-2xl text-gray-800 mb-6">
                        Informasi Kontak Pemesan
                      </h4>
                      <div className="space-y-4 p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border-2 border-orange-100 mb-8">
                        <div className="flex items-start">
                          <span className="font-semibold text-gray-600 w-32">
                            Nama:
                          </span>
                          <span className="text-gray-800 font-medium flex-1">
                            {order.customer_name || "-"}
                          </span>
                        </div>
                        {order.phone && (
                          <div className="flex items-start">
                            <span className="font-semibold text-gray-600 w-32">
                              Telepon:
                            </span>
                            <span className="text-gray-800 font-medium flex-1">
                              {order.phone}
                            </span>
                          </div>
                        )}
                        {order.email && (
                          <div className="flex items-start">
                            <span className="font-semibold text-gray-600 w-32">
                              Email:
                            </span>
                            <span className="text-gray-800 font-medium flex-1">
                              {order.email}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* TOTAL / ESTIMASI BIAYA */}
                      <div className="p-6 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-xl shadow-lg border border-blue-900">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm font-semibold text-blue-100 uppercase tracking-wide">
                              Total Estimasi Biaya
                            </p>
                            {order.base_price && (
                              <p className="text-xs text-blue-200 mt-1">
                                Termasuk ongkir dasar Rp{" "}
                                {Number(order.base_price || 0).toLocaleString(
                                  "id-ID"
                                )}
                                {order.insurance_option === "Dengan Asuransi" &&
                                  " + premi asuransi"}
                              </p>
                            )}
                          </div>
                          <p className="text-3xl font-bold text-white">
                            {order.estimated_price
                              ? `Rp ${Number(
                                  order.estimated_price
                                ).toLocaleString("id-ID")}`
                              : "-"}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </MotionWrapper>
          )}
        </div>
      </div>
    </div>
  );
};

export default CekPesanan;
