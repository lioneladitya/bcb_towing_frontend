import React, { useEffect, useState } from "react";
import getVehicleTypes from "../../../api/landing/vehicleTypeApi";
const StepJenisKendaraan = ({ formData, setFormData, nextStep, prevStep }) => {
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVehicleTypes = async () => {
      const data = await getVehicleTypes();

      if (Array.isArray(data) && data.length > 0) {
        setVehicleTypes(data);
      } else {
        setError("Data kendaraan tidak tersedia.");
      }
      setLoading(false);
    };

    fetchVehicleTypes();
  }, []);

  if (loading) return <p>Memuat data kendaraan...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Pilih Jenis Kendaraan</h2>

      <select
        className="border p-2 rounded w-full"
        value={formData.jenis_kendaraan}
        onChange={(e) =>
          setFormData({ ...formData, jenis_kendaraan: e.target.value })
        }
      >
        <option value="">-- Pilih Jenis Kendaraan --</option>
        {vehicleTypes.map((v) => (
          <option key={v.id} value={v.id}>
            {v.name} — {v.description}
          </option>
        ))}
      </select>

      <div className="flex justify-between mt-4">
        <button onClick={prevStep} className="bg-gray-400 px-4 py-2 rounded">
          Kembali
        </button>
        <button onClick={nextStep} className="bg-blue-600 px-4 py-2 rounded text-white">
          Lanjut
        </button>
      </div>
    </div>
  );
};

export default StepJenisKendaraan;
