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
    const selectedVehicle = vehicleTypes.find(v => v.id === parseInt(selectedId));
    
    setFormData(prev => ({
      ...prev,
      jenis_kendaraan: selectedId,
      harga_kendaraan: selectedVehicle?.base_price || ""
    }));
  };

  if (loading) return <p className="text-center">Memuat data kendaraan...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Pilih Jenis Kendaraan
      </h2>

      <div className="space-y-4">
        {vehicleTypes.map((v) => (
          <label
            key={v.id}
            className={`block p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
              formData.jenis_kendaraan === v.id.toString()
                ? "border-orange-500 bg-orange-50 shadow-lg"
                : "border-gray-200 hover:border-orange-300"
            }`}
          >
            <input
              type="radio"
              name="jenis_kendaraan"
              value={v.id}
              checked={formData.jenis_kendaraan === v.id.toString()}
              onChange={handleChange}
              className="sr-only"
            />
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-lg">{v.name}</p>
                <p className="text-sm text-gray-600">{v.description}</p>
              </div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default StepJenisKendaraan;