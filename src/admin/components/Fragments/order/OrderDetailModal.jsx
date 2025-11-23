// src/admin/components/Fragments/order/OrderDetailModal.jsx
import React from "react";
import {
  X,
  MapPin,
  User,
  Truck,
  DollarSign,
  Calendar,
  Shield,
  Navigation,
  Package,
  Phone,
  Mail,
} from "lucide-react";
import Badge from "../../Elements/badge";

const OrderDetailModal = ({ order, onClose }) => {
  if (!order) return null;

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

  // ✅ Format lokasi lengkap dari kabupaten, kecamatan, kelurahan
  const formatFullLocation = (type) => {
    const parts = [];
    
    if (type === "origin") {
      if (order.raw?.origin_village_name) parts.push(order.raw.origin_village_name);
      if (order.raw?.origin_subdistrict_name) parts.push(order.raw.origin_subdistrict_name);
      if (order.raw?.origin_district_name) parts.push(order.raw.origin_district_name);
      if (order.raw?.origin_province_name) parts.push(order.raw.origin_province_name);
    } else {
      if (order.raw?.destination_village_name) parts.push(order.raw.destination_village_name);
      if (order.raw?.destination_subdistrict_name) parts.push(order.raw.destination_subdistrict_name);
      if (order.raw?.destination_district_name) parts.push(order.raw.destination_district_name);
      if (order.raw?.destination_province_name) parts.push(order.raw.destination_province_name);
    }

    return parts.length > 0 ? parts.join(", ") : "-";
  };

  const originLocation = formatFullLocation("origin");
  const destinationLocation = formatFullLocation("destination");

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 text-white p-6 flex items-center justify-between rounded-t-2xl shadow-lg z-10">
          <div>
            <h2 className="text-2xl font-bold">Detail Pesanan</h2>
            <p className="text-blue-100 text-sm mt-1 flex items-center gap-2">
              <Package className="w-4 h-4" />
              Order #{order.id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200 hover:rotate-90"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status & Amount Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6 border-b-2 border-gray-100">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4">
              <p className="text-xs text-gray-600 mb-2 font-semibold uppercase tracking-wide">
                Status Pesanan
              </p>
              <Badge variant={order.statusVariant} className="text-base px-4 py-2">
                {order.status}
              </Badge>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <p className="text-xs text-gray-600 mb-2 font-semibold uppercase tracking-wide">
                Total Biaya
              </p>
              <p className="text-3xl font-bold text-blue-700 flex items-center gap-2">
                <DollarSign className="w-7 h-7" />
                {order.amount}
              </p>
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-purple-600 rounded-lg">
                <User className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                Informasi Pelanggan
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-purple-600 mt-0.5" />
                <div>
                  <span className="text-gray-600 block text-xs mb-1">
                    Nama Pelanggan
                  </span>
                  <span className="font-semibold text-gray-900">
                    {order.customer}
                  </span>
                </div>
              </div>
              {order.raw?.customer_phone && (
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-purple-600 mt-0.5" />
                  <div>
                    <span className="text-gray-600 block text-xs mb-1">
                      No. Telepon
                    </span>
                    <span className="font-semibold text-gray-900">
                      {order.raw.customer_phone}
                    </span>
                  </div>
                </div>
              )}
              {order.raw?.customer_email && (
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-purple-600 mt-0.5" />
                  <div>
                    <span className="text-gray-600 block text-xs mb-1">
                      Email
                    </span>
                    <span className="font-semibold text-gray-900">
                      {order.raw.customer_email}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Service Info */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-green-600 rounded-lg">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                Detail Layanan
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3">
                <Package className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <span className="text-gray-600 block text-xs mb-1">
                    Jenis Layanan
                  </span>
                  <span className="font-semibold text-gray-900">
                    {order.service}
                  </span>
                </div>
              </div>
              {order.raw?.vehicle_type && (
                <div className="flex items-start gap-3">
                  <Truck className="w-4 h-4 text-green-600 mt-0.5" />
                  <div>
                    <span className="text-gray-600 block text-xs mb-1">
                      Tipe Kendaraan
                    </span>
                    <span className="font-semibold text-gray-900">
                      {order.raw.vehicle_type}
                    </span>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <Shield className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <span className="text-gray-600 block text-xs mb-1">
                    Asuransi
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                      order.insurance === "Ya"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {order.insurance}
                  </span>
                </div>
              </div>
              {order.createdAt && (
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-green-600 mt-0.5" />
                  <div>
                    <span className="text-gray-600 block text-xs mb-1">
                      Tanggal Pemesanan
                    </span>
                    <span className="font-semibold text-gray-900">
                      {formatDate(order.createdAt)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Location Details */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-5 border border-orange-200">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-orange-600 rounded-lg">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Rute Perjalanan</h3>
            </div>
            <div className="space-y-4">
              {/* Origin */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <Navigation className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 w-0.5 bg-gradient-to-b from-green-500 to-red-500 min-h-[60px]"></div>
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-xs text-gray-600 mb-2 font-semibold uppercase tracking-wide">
                    Titik Penjemputan
                  </p>
                  <div className="bg-white rounded-lg p-3 shadow-sm border border-green-200">
                    <p className="font-bold text-gray-900 text-sm leading-relaxed">
                      {originLocation}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {order.raw?.origin_village_name && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-green-100 text-green-800 text-xs font-medium">
                          Kel. {order.raw.origin_village_name}
                        </span>
                      )}
                      {order.raw?.origin_subdistrict_name && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-green-100 text-green-700 text-xs font-medium">
                          Kec. {order.raw.origin_subdistrict_name}
                        </span>
                      )}
                      {order.raw?.origin_district_name && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-green-100 text-green-600 text-xs font-medium">
                          Kab. {order.raw.origin_district_name}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Destination */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-600 mb-2 font-semibold uppercase tracking-wide">
                    Tujuan Pengantaran
                  </p>
                  <div className="bg-white rounded-lg p-3 shadow-sm border border-red-200">
                    <p className="font-bold text-gray-900 text-sm leading-relaxed">
                      {destinationLocation}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {order.raw?.destination_village_name && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-100 text-red-800 text-xs font-medium">
                          Kel. {order.raw.destination_village_name}
                        </span>
                      )}
                      {order.raw?.destination_subdistrict_name && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-100 text-red-700 text-xs font-medium">
                          Kec. {order.raw.destination_subdistrict_name}
                        </span>
                      )}
                      {order.raw?.destination_district_name && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-100 text-red-600 text-xs font-medium">
                          Kab. {order.raw.destination_district_name}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Detail */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-300 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-blue-600 rounded-lg">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                Rincian Biaya
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-blue-200">
                <span className="text-gray-700 font-medium">Biaya Dasar:</span>
                <span className="font-bold text-gray-900">
                  {formatRupiah(order.raw?.estimated_price || 0)}
                </span>
              </div>
              {order.insurance === "Ya" && (
                <div className="flex justify-between items-center pb-2 border-b border-blue-200">
                  <span className="text-gray-700 font-medium flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    Asuransi:
                  </span>
                  <span className="font-bold text-green-700">Termasuk</span>
                </div>
              )}
              <div className="flex justify-between items-center pt-2 bg-blue-100 -mx-5 px-5 py-3 rounded-b-xl">
                <span className="text-blue-900 font-bold text-lg">Total:</span>
                <span className="font-bold text-blue-700 text-2xl">
                  {order.amount}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-b-2xl border-t-2 border-gray-200">
          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
          >
            <X className="w-5 h-5" />
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailModal;
