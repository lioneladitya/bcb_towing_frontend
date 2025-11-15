// src/components/Fragments/pemesanan/StepJenisPengiriman.jsx
import React, { useEffect, useState } from "react";
import getServiceTypes from "../../../api/landing/serviceTypeApi";

// Service Type Icons Component
const ServiceIcon = ({ serviceName, isSelected, className = "w-10 h-10" }) => {
  const iconColor = isSelected
    ? "text-white"
    : "text-gray-600 group-hover:text-cyan-600";

  const getIconByName = () => {
    const name = serviceName.toLowerCase();

    // Icon untuk Regular/Standard Delivery - Delivery Van
    if (
      name.includes("reguler") ||
      name.includes("standard") ||
      name.includes("normal")
    ) {
      return (
        <svg
          className={`${className} ${iconColor}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      );
    }

    // Icon untuk Express/Fast Delivery - Rocket
    if (
      name.includes("express") ||
      name.includes("cepat") ||
      name.includes("kilat")
    ) {
      return (
        <svg
          className={`${className} ${iconColor}`}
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
      );
    }

    // Icon untuk Carrier/Trailer - Container Ship
    if (
      name.includes("carrier") ||
      name.includes("trailer") ||
      name.includes("kontainer")
    ) {
      return (
        <svg
          className={`${className} ${iconColor}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      );
    }

    // Icon untuk Same Day Delivery - Plane
    if (
      name.includes("same day") ||
      name.includes("hari ini") ||
      name.includes("instan")
    ) {
      return (
        <svg
          className={`${className} ${iconColor}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
          />
        </svg>
      );
    }

    // Icon untuk Cargo/Heavy Duty - Globe/Worldwide
    if (
      name.includes("cargo") ||
      name.includes("berat") ||
      name.includes("heavy")
    ) {
      return (
        <svg
          className={`${className} ${iconColor}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    }

    // Icon untuk Paket/Package - Gift Box
    if (
      name.includes("paket") ||
      name.includes("package") ||
      name.includes("kiriman")
    ) {
      return (
        <svg
          className={`${className} ${iconColor}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
          />
        </svg>
      );
    }

    // Default Icon - Navigation/Location
    return (
      <svg
        className={`${className} ${iconColor}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    );
  };

  return getIconByName();
};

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
    setFormData((prev) => ({
      ...prev,
      jenis_pengiriman: id.toString(),
    }));
  };

  if (loading)
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 p-10 rounded-2xl shadow-lg border border-gray-100 min-h-[450px] flex items-center justify-center">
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
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </div>
          <p className="text-gray-600 font-medium">Memuat layanan...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 p-10 rounded-2xl shadow-lg border border-red-200 min-h-[450px] flex items-center justify-center">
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
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-gray-800">Jenis Pengiriman</h3>
        <p className="text-gray-500 max-w-xl mx-auto">
          Pilih metode layanan pengiriman yang sesuai dengan kebutuhan Anda
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
        {services.map((svc) => {
          const isSelected = formData.jenis_pengiriman === svc.id.toString();

          return (
            <div
              key={svc.id}
              onClick={() => handleSelect(svc.id)}
              className={`group relative p-8 border-2 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                isSelected
                  ? "bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-500 shadow-xl"
                  : "border-gray-200 hover:border-cyan-300 hover:shadow-lg bg-white"
              }`}
            >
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

              {/* Service Icon */}
              <div className="flex items-center justify-center mb-6">
                <div
                  className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    isSelected
                      ? "bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg"
                      : "bg-gray-100 group-hover:bg-cyan-100"
                  }`}
                >
                  <ServiceIcon serviceName={svc.name} isSelected={isSelected} />
                </div>
              </div>

              {/* Service Info */}
              <div className="text-center space-y-3">
                <h4
                  className={`font-bold text-xl transition-colors ${
                    isSelected
                      ? "text-cyan-700"
                      : "text-gray-800 group-hover:text-cyan-600"
                  }`}
                >
                  {svc.name}
                </h4>
                {svc.description && (
                  <p className="text-sm text-gray-600 leading-relaxed min-h-[40px]">
                    {svc.description}
                  </p>
                )}
              </div>

              {/* Selected Badge */}
              {isSelected && (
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

              {/* Hover Effect Border Glow */}
              <div
                className={`absolute inset-0 rounded-xl transition-opacity duration-300 pointer-events-none ${
                  isSelected
                    ? "opacity-0"
                    : "opacity-0 group-hover:opacity-100 bg-gradient-to-br from-cyan-100/20 to-blue-100/20"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Helper Text */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg max-w-4xl mx-auto w-full">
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
            Setiap jenis pengiriman memiliki karakteristik dan waktu tempuh yang
            berbeda. Pilih sesuai dengan tingkat urgensi kebutuhan Anda.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepJenisPengiriman;
