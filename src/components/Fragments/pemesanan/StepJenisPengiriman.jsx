// src/components/Fragments/pemesanan/StepJenisPengiriman.jsx
import React, { useEffect, useState } from "react";
import getServiceTypes from "../../../api/landing/serviceTypeApi";

const StepJenisPengiriman = ({ formData, setFormData }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServiceTypes();
        if (Array.isArray(data) && data.length > 0) {
          setServices(data);
        } else {
          setError("Tidak ada layanan tersedia.");
        }
      } catch (err) {
        setError("Gagal memuat layanan.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleSelect = (id) => {
    setFormData(prev => ({
      ...prev,
      jenis_pengiriman: id.toString()
    }));
  };

  if (loading) return <p className="text-center">Memuat layanan...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[450px] flex flex-col justify-center transition-all duration-300">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Jenis Pengiriman</h3>
        <p className="text-gray-500">Pilih metode layanan pengiriman yang sesuai</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {services.map((svc) => (
          <div
            key={svc.id}
            onClick={() => handleSelect(svc.id)}
            className={`group p-10 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
              formData.jenis_pengiriman === svc.id.toString()
                ? "border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg"
                : "border-gray-200 hover:border-orange-300 hover:shadow-md bg-white"
            }`}
          >
            <div className="flex items-center justify-center mb-5">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl transition-all duration-300">
                {svc.name.includes("Reguler") ? "Truck" : 
                 svc.name.includes("Carrier") ? "Trailer" : "Package"}
              </div>
            </div>
            <h4 className="font-bold text-center text-xl text-gray-800">{svc.name}</h4>
            {svc.description && (
              <p className="text-sm text-gray-600 text-center mt-2">{svc.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepJenisPengiriman;