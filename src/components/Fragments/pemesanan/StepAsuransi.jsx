// src/components/Fragments/pemesanan/StepAsuransi.jsx
import React from "react";

// 0,2% = 0.002 dalam bentuk desimal
const INSURANCE_PERCENT = 0.002; // 0,2% dari harga kendaraan
const MIN_INSURANCE = 100000; // minimal premi

const StepAsuransi = ({ formData, setFormData, matchedPrice }) => {
  const handleAsuransi = (value) => {
    setFormData((prev) => ({
      ...prev,
      asuransi: value,
      // jika tanpa asuransi, harga_kendaraan dan biaya asuransi dikosongkan
      harga_kendaraan: value === "tanpa" ? "" : prev.harga_kendaraan,
      biaya_asuransi: value === "tanpa" ? 0 : prev.biaya_asuransi,
    }));
  };

  // Format angka dengan separator titik untuk tampilan
  const formatNumberWithSeparator = (value) => {
    if (!value) return "";
    const numericValue = value.toString().replace(/\D/g, "");
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  // Ekstrak angka murni dari string yang sudah diformat
  const parseFormattedNumber = (value) => {
    if (!value) return "";
    return value.toString().replace(/\./g, "");
  };

  const handleHargaKendaraan = (e) => {
    const inputValue = e.target.value;
    const numericValue = parseFormattedNumber(inputValue);
    
    // Hitung biaya asuransi dari harga kendaraan
    const vehiclePrice = Number(numericValue) || 0;
    const insuranceCost =
      vehiclePrice > 0
        ? Math.max(MIN_INSURANCE, Math.round(vehiclePrice * INSURANCE_PERCENT))
        : 0;
    
    // Simpan HANYA harga kendaraan dan biaya asuransi (bukan harga kendaraan ke total)
    setFormData((prev) => ({
      ...prev,
      harga_kendaraan: numericValue, // Ini TIDAK masuk ke total biaya
      biaya_asuransi: insuranceCost,  // INI yang masuk ke total biaya
    }));
  };

  // Format rupiah
  const formatRupiah = (num) => {
    const n = Number(num) || 0;
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(n);
  };

  // Hitung estimasi premi dari harga kendaraan saja
  const vehiclePrice = Number(formData.harga_kendaraan) || 0;
  const estimatedInsurance =
    vehiclePrice > 0
      ? Math.max(MIN_INSURANCE, Math.round(vehiclePrice * INSURANCE_PERCENT))
      : 0;

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-8 lg:p-10 rounded-2xl shadow-lg border border-gray-100 min-h-[650px] flex flex-col justify-center transition-all duration-300">
      {/* Header Section */}
      <div className="mb-10 text-center space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-lg">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-gray-800">Opsi Asuransi</h3>
        <p className="text-gray-500 max-w-xl mx-auto">
          Lindungi kendaraan Anda selama proses pengiriman dengan asuransi
        </p>
      </div>

      {/* Insurance Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 max-w-4xl mx-auto w-full">
        {/* DENGAN ASURANSI */}
        <div
          onClick={() => handleAsuransi("dengan")}
          className={`group relative p-8 border-2 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
            formData.asuransi === "dengan"
              ? "bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-500 shadow-xl"
              : "border-gray-200 hover:border-cyan-300 hover:shadow-lg bg-white"
          }`}
        >
          {/* Selection Indicator */}
          <div
            className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
              formData.asuransi === "dengan"
                ? "border-cyan-500 bg-cyan-500"
                : "border-gray-300 bg-white group-hover:border-cyan-400"
            }`}
          >
            {formData.asuransi === "dengan" && (
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>

          {/* Icon */}
          <div className="mb-6 flex justify-center">
            <div
              className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                formData.asuransi === "dengan"
                  ? "bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg"
                  : "bg-gradient-to-br from-emerald-100 to-green-100 group-hover:bg-gradient-to-br group-hover:from-emerald-200 group-hover:to-green-200"
              }`}
            >
              <svg
                className={`w-10 h-10 transition-colors ${
                  formData.asuransi === "dengan"
                    ? "text-white"
                    : "text-emerald-600 group-hover:text-emerald-700"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="text-center space-y-3">
            <h4
              className={`font-bold text-xl transition-colors ${
                formData.asuransi === "dengan"
                  ? "text-cyan-700"
                  : "text-gray-800 group-hover:text-cyan-600"
              }`}
            >
              Dengan Asuransi
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Kendaraanmu akan menjadi tanggung jawab kami jika terjadi hal yang
              tidak terduga selama pengiriman.
            </p>
          </div>

          {/* Selected Badge */}
          {formData.asuransi === "dengan" && (
            <div className="mt-6 pt-4 border-t border-cyan-200 flex justify-center">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Terpilih
              </span>
            </div>
          )}
        </div>

        {/* TANPA ASURANSI */}
        <div
          onClick={() => handleAsuransi("tanpa")}
          className={`group relative p-8 border-2 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
            formData.asuransi === "tanpa"
              ? "bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-500 shadow-xl"
              : "border-gray-200 hover:border-cyan-300 hover:shadow-lg bg-white"
          }`}
        >
          {/* Selection Indicator */}
          <div
            className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
              formData.asuransi === "tanpa"
                ? "border-cyan-500 bg-cyan-500"
                : "border-gray-300 bg-white group-hover:border-cyan-400"
            }`}
          >
            {formData.asuransi === "tanpa" && (
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>

          {/* Icon */}
          <div className="mb-6 flex justify-center">
            <div
              className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                formData.asuransi === "tanpa"
                  ? "bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg"
                  : "bg-gradient-to-br from-amber-100 to-orange-100 group-hover:bg-gradient-to-br group-hover:from-amber-200 group-hover:to-orange-200"
              }`}
            >
              <svg
                className={`w-10 h-10 transition-colors ${
                  formData.asuransi === "tanpa"
                    ? "text-white"
                    : "text-amber-600 group-hover:text-amber-700"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="text-center space-y-3">
            <h4
              className={`font-bold text-xl transition-colors ${
                formData.asuransi === "tanpa"
                  ? "text-cyan-700"
                  : "text-gray-800 group-hover:text-cyan-600"
              }`}
            >
              Tanpa Asuransi
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Kendaraanmu tidak sepenuhnya menjadi tanggung jawab kami jika
              terjadi hal yang tidak terduga.
            </p>
          </div>

          {/* Selected Badge */}
          {formData.asuransi === "tanpa" && (
            <div className="mt-6 pt-4 border-t border-cyan-200 flex justify-center">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Terpilih
              </span>
            </div>
          )}
        </div>
      </div>

      {/* INPUT HARGA KENDARAAN */}
      {formData.asuransi === "dengan" && (
        <div className="mt-4 max-w-4xl mx-auto w-full">
          <div className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200 shadow-sm">
            <div className="flex items-start gap-3 mb-6">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-xl text-gray-800 mb-2">
                  Nilai Kendaraan
                </h4>
                <p className="text-sm text-gray-600">
                  Masukkan nilai/harga kendaraan untuk menghitung biaya asuransi
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Info Box */}
              <div className="p-4 bg-blue-100/60 rounded-lg border border-blue-300">
                <div className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div className="text-sm text-blue-800">
                    <p className="mb-2">
                      <span className="font-semibold">Biaya premi asuransi:</span>{" "}
                      {`${(INSURANCE_PERCENT * 100).toFixed(
                        1
                      )}% dari nilai kendaraan (minimal ${formatRupiah(
                        MIN_INSURANCE
                      )})`}
                    </p>
                    <p className="text-xs italic">
                      * Harga kendaraan hanya digunakan untuk menghitung premi. Yang ditambahkan ke total biaya adalah <span className="font-semibold">HANYA biaya premi asuransi</span>, bukan harga kendaraannya.
                    </p>
                  </div>
                </div>
              </div>

              {/* Input Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Harga Kendaraan (Rp)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                    Rp
                  </span>
                  <input
                    type="text"
                    value={formatNumberWithSeparator(formData.harga_kendaraan)}
                    onChange={handleHargaKendaraan}
                    placeholder="150.000.000"
                    className="w-full pl-12 pr-5 py-4 border-2 border-blue-200 rounded-lg focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all duration-200 text-lg placeholder-gray-400 bg-white"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Contoh: 150.000.000 atau 10.000.000
                </p>
              </div>

              {/* Preview biaya asuransi */}
              {vehiclePrice > 0 && (
                <div className="p-5 bg-white rounded-lg border-2 border-emerald-300 shadow-sm">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">
                          Biaya Premi yang Ditambahkan ke Total
                        </p>
                        <p className="text-2xl font-bold text-emerald-600">
                          {formatRupiah(estimatedInsurance)}
                        </p>
                      </div>
                    </div>
                    <div className="px-4 py-2 bg-emerald-100 rounded-lg">
                      <span className="text-sm font-semibold text-emerald-700">
                        {(INSURANCE_PERCENT * 100).toFixed(1)}% dari nilai kendaraan
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Helper Text */}
      <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg max-w-4xl mx-auto w-full">
        <div className="flex items-start gap-3">
          <svg
            className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <p className="text-sm text-amber-800">
            <span className="font-semibold">Penting:</span> Asuransi melindungi
            kendaraan Anda dari risiko kerusakan atau kehilangan selama proses
            pengiriman. Kami sangat merekomendasikan untuk menggunakan opsi
            asuransi.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepAsuransi;
