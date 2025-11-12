// src/components/Fragments/pemesanan/StepRutePengiriman.jsx
import React from "react";

const daerahList = [
  "Jakarta", "Bandung", "Surabaya", "Medan", "Makassar", "Semarang",
  "Yogyakarta", "Bali", "Palembang", "Balikpapan", "Manado", "Pontianak"
];

const StepRutePengiriman = ({ formData, handleChange }) => {
  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[450px] flex flex-col justify-center transition-all duration-300">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Pilih Rute Pengiriman</h3>
        <p className="text-gray-500">Tentukan lokasi asal dan tujuan pengiriman kendaraan Anda</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Daerah Asal</label>
          <select
            value={formData.daerah_asal}
            onChange={handleChange("daerah_asal")}
            className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
          >
            <option value="">Pilih daerah asal</option>
            {daerahList.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Daerah Tujuan</label>
          <select
            value={formData.daerah_tujuan}
            onChange={handleChange("daerah_tujuan")}
            className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
          >
            <option value="">Pilih daerah tujuan</option>
            {daerahList.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
};

export default StepRutePengiriman;
