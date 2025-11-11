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
  const [orderCode, setOrderCode] = useState("");
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Data dummy untuk simulasi
  const dummyOrders = {
    "BCB001": {
      code: "BCB001",
      status: "completed",
      customerName: "Ahmad Wijaya",
      phone: "+62 812-3456-7890",
      vehicleType: "Mobil - Toyota Avanza",
      pickupLocation: "Jl. Raya Sukabumi No. 123, Lampung",
      destination: "Bengkel Jaya Motor, Jl. Ahmad Yani No. 45",
      orderDate: "2025-11-08 14:30",
      completedDate: "2025-11-08 16:45",
      driver: "Budi Santoso",
      driverPhone: "+62 821-9876-5432",
      price: "Rp 250.000",
      paymentStatus: "Lunas",
    },
    "BCB002": {
      code: "BCB002",
      status: "in_progress",
      customerName: "Siti Nurhaliza",
      phone: "+62 813-2222-3333",
      vehicleType: "Motor - Honda Beat",
      pickupLocation: "Jl. Diponegoro No. 67, Way Kanan",
      destination: "Rumah - Jl. Sudirman No. 89",
      orderDate: "2025-11-09 10:15",
      estimatedArrival: "15 menit",
      driver: "Joko Prasetyo",
      driverPhone: "+62 822-5555-6666",
      price: "Rp 150.000",
      paymentStatus: "Belum Bayar",
    },
    "BCB003": {
      code: "BCB003",
      status: "pending",
      customerName: "Rina Susanti",
      phone: "+62 814-7777-8888",
      vehicleType: "Mobil - Daihatsu Xenia",
      pickupLocation: "Jl. Gatot Subroto No. 234, Bandar Lampung",
      destination: "Bengkel ABC, Jl. Pahlawan No. 12",
      orderDate: "2025-11-09 13:00",
      price: "Rp 200.000",
      paymentStatus: "Belum Bayar",
    },
    "BCB004": {
      code: "BCB004",
      status: "cancelled",
      customerName: "Dedi Irawan",
      phone: "+62 815-9999-0000",
      vehicleType: "Mobil - Suzuki Ertiga",
      pickupLocation: "Jl. Kartini No. 45, Lampung Tengah",
      destination: "Rumah Sakit Umum",
      orderDate: "2025-11-08 09:00",
      cancelledDate: "2025-11-08 09:30",
      cancelReason: "Dibatalkan oleh pelanggan",
      price: "Rp 300.000",
      paymentStatus: "Tidak ada biaya",
    },
  };

  const handleSearch = () => {
    setError("");
    setLoading(true);

    setTimeout(() => {
      const found = dummyOrders[orderCode.toUpperCase()];
      if (found) {
        setOrderData(found);
        setError("");
      } else {
        setOrderData(null);
        setError("Kode pesanan tidak ditemukan. Silakan periksa kembali.");
      }
      setLoading(false);
    }, 1000);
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
    return configs[status];
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Blobs */}
      <BackgroundBlob />

      {/* Content */}
      <div className="relative z-10 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <MotionWrapper delay={0}>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <FaBox className="w-4 h-4" />
                CEK PESANAN
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                Cek Status <span className="text-blue-600">Pesanan</span>
              </h1>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
                Lacak pesanan derek kendaraan Anda dengan mudah dan cepat
              </p>
            </div>
          </MotionWrapper>

          {/* Search Section */}
          <MotionWrapper delay={200}>
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-md border border-white/50 mb-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-3 text-base">
                    Masukkan Kode Pesanan
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={orderCode}
                      onChange={(e) => setOrderCode(e.target.value)}
                      placeholder="Contoh: BCB001"
                      className="w-full px-6 py-4 pr-14 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-lg uppercase bg-white/50 backdrop-blur-sm"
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
                  <p className="font-semibold text-gray-900 mb-2">
                    Kode pesanan dapat ditemukan di:
                  </p>
                  <ul className="space-y-1 text-gray-600">
                    <li>• SMS/WhatsApp konfirmasi pemesanan</li>
                    <li>• Email konfirmasi</li>
                    <li>• Struk pembayaran</li>
                  </ul>
                </div>
              </div>

              {/* Demo Codes */}
              <div className="mt-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-sm text-gray-700 mb-3 font-medium">
                  Coba kode demo:
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(dummyOrders).map((code) => (
                    <button
                      key={code}
                      onClick={() => setOrderCode(code)}
                      className="px-4 py-2 bg-white border-2 border-gray-200 rounded-xl text-sm font-medium hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 transform hover:scale-105"
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Error Message */}
          {error && (
            <MotionWrapper delay={0}>
              <div className="mb-8 bg-red-50/70 backdrop-blur-sm border-l-4 border-red-500 p-5 rounded-2xl">
                <div className="flex items-center gap-3">
                  <FaTimesCircle className="text-red-500 text-xl flex-shrink-0" />
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            </MotionWrapper>
          )}

          {/* Order Details */}
          {orderData && (
            <MotionWrapper delay={100}>
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-md overflow-hidden border border-white/50">
                {/* Status Header */}
                <div
                  className={`p-8 ${
                    getStatusConfig(orderData.status).bg
                  } border-b-4 ${getStatusConfig(orderData.status).borderColor}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
                        getStatusConfig(orderData.status).gradient
                      } flex items-center justify-center shadow-lg`}
                    >
                      {React.createElement(
                        getStatusConfig(orderData.status).icon,
                        {
                          className: "text-3xl text-white",
                        }
                      )}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">
                        {getStatusConfig(orderData.status).label}
                      </h2>
                      <p className="text-gray-600 text-base mt-1">
                        Kode: <strong>{orderData.code}</strong>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Info Grid */}
                <div className="p-8 space-y-8">
                  {/* Customer Info */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 text-xl flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                        <FaUser className="text-blue-600" />
                      </div>
                      Informasi Pelanggan
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Nama
                        </p>
                        <p className="font-semibold text-gray-900 text-base">
                          {orderData.customerName}
                        </p>
                      </div>
                      <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Telepon
                        </p>
                        <p className="font-semibold text-gray-900 text-base">
                          {orderData.phone}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Info */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 text-xl flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                        <FaCar className="text-purple-600" />
                      </div>
                      Informasi Kendaraan
                    </h3>
                    <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                      <p className="font-semibold text-gray-900 text-base">
                        {orderData.vehicleType}
                      </p>
                    </div>
                  </div>

                  {/* Location Info */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 text-xl flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                        <FaMapMarkerAlt className="text-red-600" />
                      </div>
                      Lokasi
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                        <p className="text-sm text-gray-600 mb-2 font-medium">
                          Titik Jemput
                        </p>
                        <p className="font-semibold text-gray-900 text-base">
                          {orderData.pickupLocation}
                        </p>
                      </div>
                      <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                        <p className="text-sm text-gray-600 mb-2 font-medium">
                          Tujuan
                        </p>
                        <p className="font-semibold text-gray-900 text-base">
                          {orderData.destination}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Driver Info */}
                  {orderData.driver && (
                    <div>
                      <h3 className="font-bold text-gray-900 mb-4 text-xl flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                          <FaTruck className="text-green-600" />
                        </div>
                        Informasi Driver
                      </h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                          <p className="text-sm text-gray-600 mb-1 font-medium">
                            Nama Driver
                          </p>
                          <p className="font-semibold text-gray-900 text-base">
                            {orderData.driver}
                          </p>
                        </div>
                        <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                          <p className="text-sm text-gray-600 mb-1 font-medium">
                            Telepon Driver
                          </p>
                          <p className="font-semibold text-gray-900 text-base">
                            {orderData.driverPhone}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Time Info */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 text-xl flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                        <FaCalendarAlt className="text-orange-600" />
                      </div>
                      Waktu
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Tanggal Pemesanan
                        </p>
                        <p className="font-semibold text-gray-900 text-base">
                          {orderData.orderDate}
                        </p>
                      </div>
                      {orderData.completedDate && (
                        <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                          <p className="text-sm text-gray-600 mb-1 font-medium">
                            Selesai pada
                          </p>
                          <p className="font-semibold text-gray-900 text-base">
                            {orderData.completedDate}
                          </p>
                        </div>
                      )}
                      {orderData.estimatedArrival && (
                        <div className="bg-blue-50/70 backdrop-blur-sm p-5 rounded-2xl border-2 border-blue-200">
                          <p className="text-sm text-blue-600 mb-1 font-semibold">
                            Estimasi Tiba
                          </p>
                          <p className="font-bold text-blue-700 text-xl">
                            {orderData.estimatedArrival}
                          </p>
                        </div>
                      )}
                      {orderData.cancelledDate && (
                        <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                          <p className="text-sm text-gray-600 mb-1 font-medium">
                            Dibatalkan pada
                          </p>
                          <p className="font-semibold text-gray-900 text-base">
                            {orderData.cancelledDate}
                          </p>
                        </div>
                      )}
                    </div>
                    {orderData.cancelReason && (
                      <div className="mt-4 bg-red-50/70 backdrop-blur-sm p-5 rounded-2xl border border-red-200">
                        <p className="text-sm text-red-600 mb-1 font-medium">
                          Alasan Pembatalan
                        </p>
                        <p className="font-semibold text-red-700">
                          {orderData.cancelReason}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Payment Info */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 text-xl flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                        <FaMoneyBillWave className="text-green-600" />
                      </div>
                      Informasi Pembayaran
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Total Biaya
                        </p>
                        <p className="font-bold text-gray-900 text-2xl">
                          {orderData.price}
                        </p>
                      </div>
                      <div className="bg-gray-50/70 backdrop-blur-sm p-5 rounded-2xl border border-gray-100">
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Status Pembayaran
                        </p>
                        <p
                          className={`font-semibold text-base ${
                            orderData.paymentStatus === "Lunas"
                              ? "text-green-600"
                              : "text-orange-600"
                          }`}
                        >
                          {orderData.paymentStatus}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contact Driver Button */}
                  {orderData.status === "in_progress" && (
                    <a
                      href={`tel:${orderData.driverPhone}`}
                      className="block w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-xl font-semibold text-center transition-all duration-300 shadow-md hover:shadow-xl transform hover:scale-[1.02]"
                    >
                      <FaPhone className="inline mr-2 -mt-1" />
                      Hubungi Driver
                    </a>
                  )}
                </div>
              </div>
            </MotionWrapper>
          )}
        </div>
      </div>
    </div>
  );
};

export default CekPesanan;