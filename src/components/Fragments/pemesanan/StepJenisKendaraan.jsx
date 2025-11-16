// src/components/Fragments/pemesanan/StepJenisKendaraan.jsx
import React, { useEffect, useState } from "react";
import getVehicleTypes from "../../../api/landing/vehicleTypeApi";

const StepJenisKendaraan = ({ formData, setFormData }) => {
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVehicleTypes = async () => {
      try {
        const data = await getVehicleTypes();
        if (Array.isArray(data) && data.length > 0) {
          setVehicleTypes(data);
        } else {
          setError("Data kendaraan tidak tersedia.");
        }
      } catch (err) {
        setError("Gagal memuat data kendaraan.");
      } finally {
        setLoading(false);
      }
    };

    fetchVehicleTypes();
  }, []);

  const handleChange = (e) => {
    const selectedId = e.target.value;
    const selectedVehicle = vehicleTypes.find(
      (v) => v.id === parseInt(selectedId)
    );

    setFormData((prev) => ({
      ...prev,
      jenis_kendaraan: selectedId, // ID untuk backend
      jenis_kendaraan_nama: selectedVehicle?.name || "", // NAMA untuk UI
      harga_kendaraan: selectedVehicle?.base_price || "",
    }));
  };

  if (loading)
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 p-10 rounded-2xl shadow-lg border border-gray-100 min-h-[500px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl animate-pulse">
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
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <p className="text-gray-600 font-medium">Memuat data kendaraan...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 p-10 rounded-2xl shadow-lg border border-red-200 min-h-[500px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-xl">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-red-600 font-medium">{error}</p>
        </div>
      </div>
    );

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-8 lg:p-10 rounded-2xl shadow-lg border border-gray-100 min-h-[650px] flex flex-col justify-center">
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
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-800">
          Pilih Jenis Kendaraan
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto">
          Pilih kendaraan yang sesuai dengan kebutuhan pengiriman Anda
        </p>
      </div>

      {/* Vehicle Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {vehicleTypes.map((v) => {
          const isSelected = formData.jenis_kendaraan === v.id.toString();

          return (
            <label
              key={v.id}
              className={`relative block p-6 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 group ${
                isSelected
                  ? "bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-500 shadow-xl"
                  : "bg-white border-2 border-gray-200 hover:border-cyan-300 hover:shadow-lg"
              }`}
            >
              <input
                type="radio"
                name="jenis_kendaraan"
                value={v.id}
                checked={isSelected}
                onChange={handleChange}
                className="sr-only"
              />

              {/* Selection Indicator */}
              <div
                className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  isSelected
                    ? "border-cyan-500 bg-cyan-500"
                    : "border-gray-300 bg-white group-hover:border-cyan-400"
                }`}
              >
                {isSelected && (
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

              {/* Vehicle Icon */}
              <div
                className={`mb-4 inline-flex items-center justify-center w-14 h-14 rounded-lg transition-all duration-200 ${
                  isSelected
                    ? "bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md"
                    : "bg-gray-100 group-hover:bg-cyan-100"
                }`}
              >
                <svg
                  className={`w-7 h-7 transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-gray-600 group-hover:text-cyan-600"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
              </div>

              {/* Vehicle Info */}
              <div className="space-y-2">
                <h3
                  className={`font-bold text-lg transition-colors ${
                    isSelected
                      ? "text-cyan-700"
                      : "text-gray-800 group-hover:text-cyan-600"
                  }`}
                >
                  {v.name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed min-h-[40px]">
                  {v.description}
                </p>
              </div>

              {/* Selected Badge */}
              {isSelected && (
                <div className="mt-4 pt-4 border-t border-cyan-200">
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
            </label>
          );
        })}
      </div>

      {/* Helper Text */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start gap-3">
          <svg
            className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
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
          <p className="text-sm text-blue-800">
            Pilih jenis kendaraan yang paling sesuai dengan volume dan jenis
            barang yang akan dikirim untuk estimasi harga yang akurat.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepJenisKendaraan;
