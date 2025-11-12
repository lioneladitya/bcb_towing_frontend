// src/components/Fragments/pemesanan/StepKonfirmasi.jsx
import React, { useState } from "react";
import orderApi from "../../../api/landing/orderApi";
const StepKonfirmasi = ({ formData, resetForm, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleFinalSubmit = async () => {
    setLoading(true);
    try {
      // kirim formData ke backend orders
      const res = await orderApi.create(formData);
      if (res.data?.success) {
        alert("✅ Pemesanan berhasil dibuat!");
        resetForm();
        if (onSuccess) onSuccess(res.data.data);
      } else {
        alert("⚠️ " + (res.data?.message || "Gagal membuat pemesanan"));
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan saat mengirim pesanan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300">
      <div className="text-center mb-10">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
          <span className="text-5xl">📋</span>
        </div>
        <h3 className="font-bold text-3xl text-gray-800 mb-2">Ringkasan Pemesanan Anda</h3>
        <p className="text-gray-500">Periksa kembali detail pemesanan sebelum konfirmasi</p>
      </div>

      <div className="space-y-6 p-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border-2 border-gray-100 mb-8">
        <div className="flex justify-between items-center py-3 border-b border-gray-200">
          <span className="font-semibold text-gray-600">Rute Pengiriman</span>
          <span className="font-bold text-gray-800 text-right">{formData.daerah_asal} → {formData.daerah_tujuan}</span>
        </div>
        <div className="flex justify-between items-center py-3 border-b border-gray-200">
          <span className="font-semibold text-gray-600">Jenis Kendaraan</span>
          <span className="font-bold text-gray-800 text-right">{formData.jenis_kendaraan || '-'}</span>
        </div>
        <div className="flex justify-between items-center py-3 border-b border-gray-200">
          <span className="font-semibold text-gray-600">Jenis Layanan</span>
          <span className="font-bold text-gray-800 text-right">{formData.jenis_pengiriman || '-'}</span>
        </div>
        <div className="flex justify-between items-center py-3 border-b border-gray-200">
          <span className="font-semibold text-gray-600">Opsi Asuransi</span>
          <span className="font-bold text-gray-800 text-right">{formData.asuransi || '-'}</span>
        </div>
        {formData.asuransi === "dengan" && formData.harga_kendaraan && (
          <div className="flex justify-between items-center py-3">
            <span className="font-semibold text-gray-600">Harga Kendaraan</span>
            <span className="font-bold text-gray-800 text-right">Rp {parseInt(formData.harga_kendaraan).toLocaleString()}</span>
          </div>
        )}
      </div>

      <h4 className="font-bold text-2xl text-gray-800 mb-6">Informasi Kontak Pemesan</h4>
      <div className="space-y-4 p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border-2 border-orange-100">
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-32">Nama:</span>
          <span className="text-gray-800 font-medium flex-1">{formData.nama_pemesan || '-'}</span>
        </div>
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-32">Telepon:</span>
          <span className="text-gray-800 font-medium flex-1">{formData.telpon_pemesan || '-'}</span>
        </div>
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-32">Email:</span>
          <span className="text-gray-800 font-medium flex-1">{formData.email_pemesan || '-'}</span>
        </div>
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-32">Alamat:</span>
          <span className="text-gray-800 font-medium flex-1">{formData.alamat_pemesan || '-'}</span>
        </div>
      </div>

      <div className="flex justify-end mt-6 space-x-4">
        <button
          onClick={resetForm}
          className="px-8 py-4 bg-gradient-to-r from-gray-400 to-gray-500 text-white rounded-xl font-semibold hover:from-gray-500 hover:to-gray-600 transition-all duration-300"
        >
          ↺ Kembali ke Awal
        </button>
        <button
          onClick={handleFinalSubmit}
          disabled={loading}
          className="px-10 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
        >
          {loading ? "Mengirim..." : "✓ Buat Pesanan Sekarang"}
        </button>
      </div>
    </div>
  );
};

export default StepKonfirmasi;
