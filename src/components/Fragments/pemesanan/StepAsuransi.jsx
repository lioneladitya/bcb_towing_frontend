// src/components/Fragments/pemesanan/StepAsuransi.jsx
import React from "react";

// 0,2% = 0.002 dalam bentuk desimal
const INSURANCE_PERCENT = 0.002; // 0,2% dari harga kendaraan
const MIN_INSURANCE = 100000;    // minimal premi

const StepAsuransi = ({ formData, setFormData, matchedPrice }) => {
  const handleAsuransi = (value) => {
    setFormData((prev) => ({
      ...prev,
      asuransi: value,
      // jika tanpa asuransi, harga_kendaraan dikosongkan
      harga_kendaraan: value === "tanpa" ? "" : prev.harga_kendaraan,
    }));
  };

  const handleHargaKendaraan = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      harga_kendaraan: value,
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
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[450px] transition-all duration-300">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Opsi Asuransi</h3>
        <p className="text-gray-500">Lindungi kendaraan Anda selama pengiriman</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* DENGAN ASURANSI */}
        <div
          onClick={() => handleAsuransi("dengan")}
          className={`group p-8 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
            formData.asuransi === "dengan"
              ? "border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl"
              : "border-gray-200 hover:border-orange-300 hover:shadow-lg bg-white"
          }`}
        >
          <div className="mb-5 flex justify-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center text-4xl shadow-md">
              Shield
            </div>
          </div>
          <h4 className="font-bold text-center text-lg text-gray-800 mb-3">
            Dengan Asuransi
          </h4>
          <p className="text-sm text-center text-gray-600">
            Kendaraanmu akan menjadi tanggung jawab kami jika terjadi hal yang
            tidak terduga.
          </p>
        </div>

        {/* TANPA ASURANSI */}
        <div
          onClick={() => handleAsuransi("tanpa")}
          className={`group p-8 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
            formData.asuransi === "tanpa"
              ? "border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl"
              : "border-gray-200 hover:border-orange-300 hover:shadow-lg bg-white"
          }`}
        >
          <div className="mb-5 flex justify-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-100 to-pink-100 flex items-center justify-center text-4xl shadow-md">
              Warning
            </div>
          </div>
          <h4 className="font-bold text-center text-lg text-gray-800 mb-3">
            Tanpa Asuransi
          </h4>
          <p className="text-sm text-center text-gray-600">
            Kendaraanmu tidak sepenuhnya menjadi tanggung jawab kami jika
            terjadi hal yang tidak terduga.
          </p>
        </div>
      </div>

      {/* INPUT HARGA KENDARAAN */}
      {formData.asuransi === "dengan" && (
        <div className="mt-8 p-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-200">
          <h4 className="font-bold text-xl mb-3 text-gray-800">
            Harga Kendaraan
          </h4>

          <p className="text-sm text-gray-600 mb-4">
            Biaya asuransi:{" "}
            {`${(INSURANCE_PERCENT * 100).toFixed(1)}% dari harga kendaraan, minimal ${formatRupiah(
              MIN_INSURANCE
            )}`}
          </p>

          <input
            type="number"
            value={formData.harga_kendaraan || ""}
            onChange={handleHargaKendaraan}
            placeholder="Contoh: 150000000"
            className="w-full px-5 py-4 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-lg placeholder-gray-400"
          />

          {/* Preview biaya asuransi */}
          {vehiclePrice > 0 && (
            <div className="mt-4 p-4 bg-white rounded-xl border border-blue-200">
              <p className="text-sm text-gray-600">
                Estimasi biaya asuransi:{" "}
                <span className="font-bold text-blue-600">
                  {formatRupiah(estimatedInsurance)}
                </span>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StepAsuransi;
