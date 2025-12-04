import React, { useState, useEffect } from "react";
import {
  Truck,
  Package,
  Shield,
  Phone,
  CheckCircle,
  MapPin,
  Award,
  Users,
  Wrench,
} from "lucide-react";
import BackgroundBlob from "../../Elements/Background/BackgroundBlob";

// Motion Wrapper Component
const MotionWrapper = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
    >
      {children}
    </div>
  );
};

const BCBTowingServices = () => {
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      id: 1,
      title: "Single Towing",
      subtitle: "Derek Individual Profesional",
      description:
        "Layanan derek/angkut untuk satu kendaraan dengan penanganan khusus dan aman. Armada modern dilengkapi lift hidrolik dan pengaman roda untuk memastikan kendaraan Anda tiba dengan kondisi sempurna.",
      image:
        "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing6.jpg?raw=true", // ✅ Link eksternal
      features: [
        "Layanan 24/7 Siaga",
        "Respons Maksimal 30 Menit",
        "Penanganan Extra Hati-hati",
        "Driver Bersertifikat",
        "Tarif Transparan",
      ],
      color: "from-blue-500 to-blue-600",
      iconColor: "bg-blue-600",
    },
    {
      id: 2,
      title: "Car Carrier Towing",
      subtitle: "Transportasi Multi-Kendaraan",
      description:
        "Solusi efisien untuk pengiriman hingga 8 kendaraan sekaligus. Cocok untuk dealer, rental mobil, atau relokasi kendaraan dengan sistem pengamanan berlapis dan asuransi all risk.",
      image: "https://live.staticflickr.com/65535/50926637261_5fc098df57_b.jpg", // ✅ Link eksternal
      features: [
        "Kapasitas Hingga 8 Unit",
        "Sistem Pengamanan Berlapis",
        "Hemat Biaya Operasional",
        "Live Tracking GPS",
        "Asuransi All Risk",
        "Dokumentasi Lengkap",
      ],
      color: "from-cyan-500 to-blue-500",
      iconColor: "bg-cyan-600",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "Asuransi Kendaraan",
      description:
        "Perlindungan menyeluruh dengan coverage hingga Rp 500 juta per unit",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      icon: Wrench,
      title: "Armada Terawat",
      description:
        "Maintenance rutin dan inspeksi ketat untuk performa maksimal",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      icon: Users,
      title: "Driver Profesional",
      description: "Tim berpengalaman 5+ tahun dengan sertifikasi nasional",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      icon: MapPin,
      title: "Jangkauan Luas",
      description: "Layanan tersedia di seluruh Indonesia dengan armada siaga",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <BackgroundBlob />

      {/* Hero Section + Services */}
      <div className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <MotionWrapper delay={0}>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-8 backdrop-blur-sm border border-blue-200/50 shadow-sm">
                <Truck className="w-4 h-4" />
                LAYANAN PROFESIONAL
              </div>

              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-20 h-1 bg-gradient-to-r from-transparent to-blue-600 rounded-full"></div>
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                <div className="w-20 h-1 bg-gradient-to-l from-transparent to-blue-600 rounded-full"></div>
              </div>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Pilihan <span className="text-blue-600">Layanan Derek</span>
                </h2>
                <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
                  Kami menyediakan dua jenis layanan untuk memenuhi kebutuhan
                  transportasi kendaraan Anda
                </p>
              </div>
            </div>
          </MotionWrapper>

          {/* Services Cards in Hero */}
          <MotionWrapper delay={200}>
            <div className="mb-28">
              <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {services.map((service, index) => (
                  <MotionWrapper key={service.id} delay={300 + index * 150}>
                    <div
                      className="group relative bg-white/90 backdrop-blur-md rounded-3xl p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 overflow-hidden h-full"
                      onMouseEnter={() => setActiveService(service.id)}
                      onMouseLeave={() => setActiveService(null)}
                    >
                      {/* Background gradient on hover */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                      />

                      <div className="relative z-10">
                        {/* Icon/Image */}
                        <div className="flex justify-center mb-8">
                          <div className="w-56 h-56 rounded-2xl overflow-hidden shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                            <img
                              src={service.image}
                              alt={service.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="text-center">
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                            {service.title}
                          </h3>
                          <p className="text-blue-600 font-semibold mb-6 text-base">
                            {service.subtitle}
                          </p>
                          <p className="text-gray-600 text-sm md:text-base mb-8 leading-relaxed">
                            {service.description}
                          </p>

                          {/* Features */}
                          <div className="space-y-3.5 mb-8 text-left">
                            {service.features.map((feat, idx) => (
                              <div
                                key={idx}
                                className={`flex items-start space-x-3 transition-all duration-300 ${
                                  activeService === service.id
                                    ? "translate-x-2"
                                    : ""
                                }`}
                              >
                                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 text-sm md:text-base font-medium">
                                  {feat}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </MotionWrapper>
                ))}
              </div>
            </div>
          </MotionWrapper>

          {/* Features Grid */}
          <MotionWrapper delay={600}>
            <div className="mb-20">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-8 backdrop-blur-sm border border-blue-200/50 shadow-sm">
                  <Award className="w-4 h-4" />
                  KEUNGGULAN KAMI
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Mengapa Memilih{" "}
                  <span className="text-blue-600">BCB Towing?</span>
                </h2>
                <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
                  Kami berkomitmen memberikan layanan terbaik dengan standar
                  profesional internasional
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                  <MotionWrapper key={index} delay={700 + index * 100}>
                    <div className="group bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100">
                      <div
                        className={`w-16 h-16 rounded-xl ${feature.iconBg} flex items-center justify-center mb-5 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                      >
                        <feature.icon
                          className={`w-8 h-8 ${feature.iconColor}`}
                          strokeWidth={2}
                        />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </MotionWrapper>
                ))}
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </div>
  );
};

export default BCBTowingServices;
