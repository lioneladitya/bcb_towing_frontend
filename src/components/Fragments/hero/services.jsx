import React, { useState, useEffect } from "react";
import {
  Truck,
  Package,
  Shield,
  Clock,
  Phone,
  CheckCircle,
  Car,
  Camera,
} from "lucide-react";

// Motion Wrapper Component
const MotionWrapper = ({ children, delay = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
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
      subtitle: "Layanan Derek Individual",
      description:
        "Kami menyediakan layanan derek untuk satu mobil dengan profesionalisme tinggi. Armada kami dilengkapi dengan peralatan modern untuk memastikan kendaraan Anda ditangani dengan aman dan hati-hati.",
      icon: Truck,
      features: [
        "Tersedia 24/7",
        "Respons Cepat",
        "Penanganan Aman",
        "Driver Berpengalaman",
        "Harga Terjangkau",
      ],
      color: "bg-blue-600",
      hoverColor: "hover:bg-blue-700",
      delay: 0,
    },
    {
      id: 2,
      title: "Car Carrier Towing",
      subtitle: "Layanan Derek Multi-Kendaraan",
      description:
        "Solusi efisien untuk pengiriman beberapa kendaraan sekaligus. Ideal untuk dealer, showroom, atau kebutuhan transportasi massal dengan sistem keamanan berlapis.",
      icon: Package,
      features: [
        "Kapasitas Multiple Unit",
        "Sistem Keamanan Berlapis",
        "Efisiensi Biaya",
        "Tracking Real-time",
        "Asuransi Pengiriman",
      ],
      color: "bg-blue-500",
      hoverColor: "hover:bg-blue-600",
      delay: 200,
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "Asuransi Lengkap",
      description:
        "Perlindungan comprehensive untuk keamanan dan ketenangan pikiran Anda",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      icon: Clock,
      title: "Maintenance Rutin",
      description:
        "Perawatan berkala untuk memastikan kondisi kendaraan selalu prima",
      gradient: "from-blue-600 to-indigo-600",
    },
    {
      icon: Phone,
      title: "Support 24/7",
      description:
        "Tim customer service siap membantu Anda kapan saja dibutuhkan",
      gradient: "from-indigo-600 to-purple-600",
    },
    {
      icon: Car,
      title: "Booking Online",
      description:
        "Proses reservasi mudah dan cepat melalui website atau WhatsApp",
      gradient: "from-blue-500 to-cyan-500",
    },
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: "Keamanan Terjamin",
      description:
        "Kendaraan Anda ditangani dengan standar keamanan tertinggi dan peralatan modern",
    },
    {
      icon: Clock,
      title: "Layanan 24/7",
      description: "Siap melayani kapan pun Anda membutuhkan bantuan darurat atau terjadwal",
    },
    {
      icon: Phone,
      title: "Respons Cepat",
      description:
        "Tim kami siap merespons panggilan Anda dengan cepat dan profesional",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Decorative Background Blobs - Same as Gallery */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-6000"></div>
      
      {/* Gradient Overlay - Same as Gallery */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-slate-50/80 to-purple-50/80"></div>

      {/* Hero Section */}
      <div className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <MotionWrapper delay={0}>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Truck className="w-4 h-4" />
                BCB TOWING SERVICES
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                Layanan <span className="text-blue-600">Kami</span>
              </h1>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                Jasa penerikan mobil derek yang tersebar di seluruh Indonesia. Cepat, terjangkau, dan profesional.
              </p>
            </div>
          </MotionWrapper>

          {/* Features Section */}
          <MotionWrapper delay={200}>
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <span className="text-lg">⭐</span>
                  FITUR UNGGULAN
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Fitur <span className="text-blue-600">Unggulan BCB Towing</span>
                </h2>
                <p className="text-gray-600 text-base max-w-2xl mx-auto">
                  Nikmati berbagai layanan terbaik dan fitur unggulan yang dirancang khusus untuk Anda
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                  <MotionWrapper key={index} delay={300 + index * 100}>
                    <div className="group bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/50">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                        <feature.icon className="w-8 h-8 text-white" strokeWidth={2} />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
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

          {/* Services Section */}
          <MotionWrapper delay={400}>
            <div className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Layanan <span className="text-blue-600">Towing Profesional</span>
                </h2>
                <p className="text-gray-600 text-base max-w-2xl mx-auto">
                  Pilih layanan yang paling sesuai dengan kebutuhan Anda
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {services.map((service, index) => (
                  <MotionWrapper key={service.id} delay={500 + index * 150}>
                    <div
                      className="group bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/50"
                      onMouseEnter={() => setActiveService(service.id)}
                      onMouseLeave={() => setActiveService(null)}
                    >
                      <div className={`w-24 h-24 rounded-2xl ${service.color} flex items-center justify-center mb-6 mx-auto transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                        <service.icon className="w-12 h-12 text-white" strokeWidth={1.5} />
                      </div>

                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-blue-600 font-semibold mb-4 text-base">
                          {service.subtitle}
                        </p>
                        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                          {service.description}
                        </p>

                        <div className="space-y-2 mb-6">
                          {service.features.map((feat, idx) => (
                            <div
                              key={idx}
                              className={`flex items-center space-x-2 transition-all duration-300 ${
                                activeService === service.id ? "scale-105" : ""
                              }`}
                            >
                              <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                              <span className="text-gray-700 text-sm font-medium">
                                {feat}
                              </span>
                            </div>
                          ))}
                        </div>

                        <button className={`w-full ${service.color} ${service.hoverColor} text-white font-semibold px-8 py-3 rounded-xl transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-xl`}>
                          Hubungi Kami
                        </button>
                      </div>
                    </div>
                  </MotionWrapper>
                ))}
              </div>
            </div>
          </MotionWrapper>

          {/* Why Choose Us Section
          <MotionWrapper delay={600}>
            <div className="pb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Mengapa Memilih <span className="text-blue-600">BCB Towing?</span>
                </h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
              </div>

              <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {whyChooseUs.map((item, index) => (
                  <MotionWrapper key={index} delay={700 + index * 100}>
                    <div className="group bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/50">
                      <div className="inline-flex p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl mb-6 transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                        <item.icon className="w-10 h-10 text-blue-600" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </MotionWrapper>
                ))}
              </div>
            </div>
          </MotionWrapper> */}
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animation-delay-6000 {
          animation-delay: 6s;
        }
      `}</style>
    </div>
  );
};

export default BCBTowingServices;