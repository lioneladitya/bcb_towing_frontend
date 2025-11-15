// src/components/Fragments/pemesanan/StepInformasiPemesan.jsx
import React from "react";

const StepInformasiPemesan = ({ formData, handleChange }) => {
  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 space-y-8 transition-all duration-300">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          Informasi Pemesan
        </h3>
        <p className="text-gray-500">
          Lengkapi data diri Anda untuk proses pemesanan
        </p>
      </div>

      {/* Nama Lengkap */}
      <div className="space-y-2">
        <label
          htmlFor="nama_pemesan"
          className="text-sm font-semibold text-gray-700 uppercase tracking-wide block"
        >
          Nama Lengkap
        </label>
        <input
          id="nama_pemesan"
          name="nama_pemesan"
          type="text"
          value={formData.nama_pemesan}
          onChange={handleChange("nama_pemesan")}
          className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
          placeholder="Masukkan nama lengkap Anda"
          autoComplete="name"
          required
        />
      </div>

      {/* Alamat Lengkap */}
      <div className="space-y-2">
        <label
          htmlFor="alamat_pemesan"
          className="text-sm font-semibold text-gray-700 uppercase tracking-wide block"
        >
          Alamat Lengkap
        </label>
        <textarea
          id="alamat_pemesan"
          name="alamat_pemesan"
          value={formData.alamat_pemesan}
          onChange={handleChange("alamat_pemesan")}
          rows={3}
          className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white resize-none"
          placeholder="Masukkan alamat lengkap penjemputan/pengantaran"
        />
      </div>

      {/* Telepon & Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Telepon (wajib) */}
        <div className="space-y-2">
          <label
            htmlFor="telpon_pemesan"
            className="text-sm font-semibold text-gray-700 uppercase tracking-wide block"
          >
            Nomor Telepon
          </label>
          <input
            id="telpon_pemesan"
            name="telpon_pemesan"
            type="tel"
            value={formData.telpon_pemesan}
            onChange={handleChange("telpon_pemesan")}
            placeholder="Contoh: 081234567890"
            className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
            autoComplete="tel"
            required
          />
        </div>

        {/* Email (opsional) */}
        <div className="space-y-2">
          <label
            htmlFor="email_pemesan"
            className="text-sm font-semibold text-gray-700 uppercase tracking-wide block"
          >
            Email
            <span className="ml-1 text-gray-400 normal-case text-xs">
              (Opsional)
            </span>
          </label>
          <input
            id="email_pemesan"
            name="email_pemesan"
            type="email"
            value={formData.email_pemesan}
            onChange={handleChange("email_pemesan")}
            placeholder="Contoh: nama@email.com"
            className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
            autoComplete="email"
          />
        </div>
      </div>

      {/* Catatan Tambahan */}
      <div className="space-y-2">
        <label
          htmlFor="catatan"
          className="text-sm font-semibold text-gray-700 uppercase tracking-wide block"
        >
          Catatan Tambahan{" "}
          <span className="text-gray-400 normal-case text-xs">
            (Opsional)
          </span>
        </label>
        <textarea
          id="catatan"
          name="catatan"
          value={formData.catatan}
          onChange={handleChange("catatan")}
          rows={3}
          className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white resize-none"
          placeholder="Informasi tambahan terkait penjemputan atau kondisi kendaraan"
        />
      </div>
    </div>
  );
};

export default StepInformasiPemesan;
