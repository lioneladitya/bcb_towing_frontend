// src/components/Fragments/pemesanan/StepRingkasanHarga.jsx
import React from "react";

const StepRingkasanHarga = ({ formData, hargaKendaraan, hargaPengiriman, hargaAsuransi }) => {
  const total = hargaKendaraan + hargaPengiriman + hargaAsuransi;
  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300">
      <div className="text-center mb-10">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
          <span className="text-5xl">✓</span>
        </div>
        <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-3">
          Rp {total.toLocaleString()}
        </h2>
        <p className="text-gray-500 text-lg">Total biaya pengiriman kendaraan Anda</p>
      </div>

      <div className="border-t-2 border-gray-100 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-5">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="font-semibold text-gray-600">Asal Daerah</span>
              <span className="font-bold text-gray-800">{formData.daerah_asal || "-"}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="font-semibold text-gray-600">Jenis Kendaraan</span>
              <span className="font-bold text-gray-800 text-right">{formData.jenis_kendaraan || "-"}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="font-semibold text-gray-600">Asuransi</span>
              <span className="font-bold text-gray-800">{formData.asuransi || "-"}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="font-semibold text-gray-600">Biaya Layanan</span>
              <span className="font-bold text-orange-600">Rp {total.toLocaleString()}</span>
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="font-semibold text-gray-600">Tujuan Daerah</span>
              <span className="font-bold text-gray-800">{formData.daerah_tujuan || "-"}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="font-semibold text-gray-600">Jenis Pengiriman</span>
              <span className="font-bold text-gray-800 text-right">{formData.jenis_pengiriman || "-"}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="font-semibold text-gray-600">Harga Kendaraan</span>
              <span className="font-bold text-gray-800">
                {formData.asuransi === "dengan" && formData.harga_kendaraan
                  ? `Rp ${parseInt(formData.harga_kendaraan).toLocaleString()}`
                  : "-"}
              </span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="font-semibold text-gray-600">Biaya Asuransi</span>
              <span className="font-bold text-blue-600">
                {formData.asuransi === "dengan" && hargaAsuransi
                  ? `Rp ${Math.round(hargaAsuransi).toLocaleString()}`
                  : "-"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepRingkasanHarga;
