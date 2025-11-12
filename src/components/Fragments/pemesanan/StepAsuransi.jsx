// src/components/Fragments/pemesanan/StepAsuransi.jsx
import React from "react";

const StepAsuransi = ({ formData, handleChange }) => {
  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[450px] transition-all duration-300">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Opsi Asuransi</h3>
        <p className="text-gray-500">Lindungi kendaraan Anda selama pengiriman</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div
          onClick={() => handleChange("asuransi")({ target: { value: "dengan" } })}
          className={`group p-8 border-2 rounded-2xl cursor-pointer ${
            formData.asuransi === "dengan"
              ? "border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg"
              : "border-gray-200 hover:border-orange-300 hover:shadow-md bg-white"
          }`}
        >
          <div className="mb-5 flex justify-center">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl">🛡️</div>
          </div>
          <h4 className="font-bold text-center text-lg text-gray-800 mb-3">Dengan Asuransi</h4>
          <p className="text-sm text-center text-gray-600">
            Kendaraanmu akan menjadi tanggung jawab kami jika terjadi hal yang tidak terduga.
          </p>
        </div>

        <div
          onClick={() => handleChange("asuransi")({ target: { value: "tanpa" } })}
          className={`group p-8 border-2 rounded-2xl cursor-pointer ${
            formData.asuransi === "tanpa"
              ? "border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg"
              : "border-gray-200 hover:border-orange-300 hover:shadow-md bg-white"
          }`}
        >
          <div className="mb-5 flex justify-center">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl">⚠️</div>
          </div>
          <h4 className="font-bold text-center text-lg text-gray-800 mb-3">Tanpa Asuransi</h4>
          <p className="text-sm text-center text-gray-600">
            Kendaraanmu tidak sepenuhnya menjadi tanggung jawab kami jika terjadi hal yang tidak terduga.
          </p>
        </div>
      </div>

      {formData.asuransi === "dengan" && (
        <div className="mt-8 p-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-200">
          <h4 className="font-bold text-xl mb-3 text-gray-800">Harga Kendaraan</h4>
          <p className="text-sm text-gray-600 mb-4">Biaya asuransi akan dihitung dari harga kendaraan Anda (jika ada rate asuransi dari backend)</p>
          <input
            type="number"
            value={formData.harga_kendaraan || ""}
            onChange={handleChange("harga_kendaraan")}
            placeholder="Contoh: 150000000"
            className="w-full px-5 py-4 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-lg"
          />
        </div>
      )}
    </div>
  );
};

export default StepAsuransi;
