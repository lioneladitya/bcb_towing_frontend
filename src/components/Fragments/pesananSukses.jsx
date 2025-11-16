import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaCar,
  FaMoneyBillWave,
  FaUser,
  FaRegCopy,
} from "react-icons/fa";

const PesananSukses = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;
  const [copied, setCopied] = useState(false);

  if (!order) {
    // Jika user akses langsung tanpa state, arahkan ke cek pesanan
    navigate("/cekpesanan");
    return null;
  }

  const formatLocation = (o, type) => {
    if (type === "origin") {
      if (o.origin_village_name && o.origin_subdistrict_name) {
        return `${o.origin_village_name}, ${o.origin_subdistrict_name}`;
      }
      if (o.origin_district_name && o.origin_province_name) {
        return `${o.origin_district_name}, ${o.origin_province_name}`;
      }
      return o.origin_district_name || o.origin_province_name || "-";
    }
    if (type === "destination") {
      if (o.destination_village_name && o.destination_subdistrict_name) {
        return `${o.destination_village_name}, ${o.destination_subdistrict_name}`;
      }
      if (o.destination_district_name && o.destination_province_name) {
        return `${o.destination_district_name}, ${o.destination_province_name}`;
      }
      return o.destination_district_name || o.destination_province_name || "-";
    }
    return "-";
  };

  const handleCopyCode = async () => {
    if (!order.order_code) return;
    try {
      await navigator.clipboard.writeText(order.order_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Gagal menyalin kode:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 flex items-center justify-center px-4 py-10">
      <div className="bg-white max-w-3xl w-full rounded-3xl shadow-xl border border-gray-100 p-10">
        {/* Header sukses */}
        <div className="text-center mb-10">
          <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
            <FaCheckCircle className="text-4xl text-green-500" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Pesanan Berhasil Dibuat!
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Terima kasih {order.customer_name || ""}, pesanan Anda telah
            diterima dan akan segera diproses. Simpan kode pemesanan ini untuk
            melihat detail pesanan Anda.
          </p>
        </div>

        {/* Kode pemesanan + copy */}
        {order.order_code && (
          <div className="text-center mb-10">
            <p className="text-xs text-gray-500 mb-1">
              Kode pemesanan untuk pesanan ini
            </p>
            <div className="flex items-center justify-center gap-3">
              <p className="text-2xl md:text-3xl font-extrabold tracking-[0.3em] text-gray-900">
                {order.order_code}
              </p>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                <FaRegCopy className="w-3 h-3" />
                {copied ? "Disalin" : "Salin"}
              </button>
            </div>
          </div>
        )}

        {/* Ringkasan singkat */}
        <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border border-gray-100 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <FaMapMarkerAlt className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Rute Pengiriman</p>
              <p className="text-sm md:text-base font-semibold text-gray-900">
                {formatLocation(order, "origin")} →{" "}
                {formatLocation(order, "destination")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
              <FaCar className="text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Jenis Kendaraan & Layanan</p>
              <p className="text-sm md:text-base font-semibold text-gray-900">
                {order.vehicle_type || "-"} • {order.service_type || "-"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <FaMoneyBillWave className="text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Estimasi Biaya</p>
              <p className="text-lg md:text-xl font-bold text-gray-900">
                {order.estimated_price
                  ? `Rp ${Number(order.estimated_price).toLocaleString(
                      "id-ID"
                    )}`
                  : "-"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
              <FaUser className="text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Nama Pemesan</p>
              <p className="text-sm md:text-base font-semibold text-gray-900">
                {order.customer_name || "-"}
              </p>
            </div>
          </div>
        </div>

        {/* Tombol aksi */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex-1 py-3 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-sm"
          >
            Kembali ke Beranda
          </button>
          <button
            onClick={() =>
              navigate("/cekpesanan", {
                state: { presetName: order.customer_name },
              })
            }
            className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm"
          >
            Lihat di Menu Cek Pesanan
          </button>
        </div>
      </div>
    </div>
  );
};

export default PesananSukses;
