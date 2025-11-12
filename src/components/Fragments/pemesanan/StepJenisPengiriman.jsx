// src/components/Fragments/pemesanan/StepJenisPengiriman.jsx
import React from "react";

/**
 * value untuk option adalah service_type_id (number)
 * Contoh: 1 -> Reguler, 2 -> Ekspres, 3 -> Car Carrier (sesuaikan DB)
 */
const options = [
  { id: 1, label: "Reguler" },
  { id: 2, label: "Ekspres" },
  { id: 3, label: "Car Carrier" },
];

const StepJenisPengiriman = ({ formData, handleChange }) => {
  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[450px] flex flex-col justify-center transition-all duration-300">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Jenis Pengiriman</h3>
        <p className="text-gray-500">Pilih metode layanan pengiriman yang sesuai</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {options.map((opt) => (
          <div
            key={opt.id}
            onClick={() => handleChange("jenis_pengiriman")({ target: { value: String(opt.id) } })}
            className={`group p-10 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
              String(formData.jenis_pengiriman) === String(opt.id)
                ? "border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg"
                : "border-gray-200 hover:border-orange-300 hover:shadow-md bg-white"
            }`}
          >
            <div className="flex items-center justify-center mb-5">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl transition-all duration-300">
                {opt.id === 1 ? "🚛" : opt.id === 2 ? "⚡" : "🚚"}
              </div>
            </div>
            <h4 className="font-bold text-center text-xl text-gray-800">{opt.label}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepJenisPengiriman;
