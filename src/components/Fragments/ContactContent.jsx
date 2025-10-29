import React, { useState, useEffect } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  MessageCircle,
  Shield,
  Users,
  Zap,
} from "lucide-react";

const Contact = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger animasi langsung setelah komponen dimuat
    setTimeout(() => setMounted(true), 50);
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      title: "Hotline 24/7",
      primary: "+62 812-3456-7890",
      secondary: "Siap Melayani Kapan Saja",
      color: "from-blue-500 to-blue-600",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      link: "tel:+6281234567890",
      features: ["Respon Cepat", "Emergency Call", "Gratis Konsultasi"],
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      primary: "+62 896-3049-5291",
      secondary: "Chat Langsung dengan Tim",
      color: "from-green-500 to-green-600",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      link: "https://wa.me/6289630495291",
      features: ["Booking Instant", "Tracking Real-time", "Update Status"],
      highlight: true,
    },
    {
      icon: Mail,
      title: "Email Support",
      primary: "info@bcbtowing.com",
      secondary: "Untuk Pertanyaan & Kerjasama",
      color: "from-purple-500 to-purple-600",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      link: "mailto:info@bcbtowing.com",
      features: ["Corporate Service", "Partnership", "Complaint Handling"],
    },
    {
      icon: MapPin,
      title: "Lokasi Kantor",
      primary: "Jakarta Pusat",
      secondary: "Jl. Thamrin No. 123",
      color: "from-orange-500 to-orange-600",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      features: [
        "Area Parkir Luas",
        "Ruang Tunggu AC",
        "Fasilitas Lengkap",
      ],
    },
  ];

  const operationalInfo = [
    {
      icon: Clock,
      title: "Jam Operasional",
      value: "24/7",
      description: "Siaga Setiap Hari",
      gradient: "from-blue-600 to-cyan-600",
    },
    {
      icon: Users,
      title: "Tim Profesional",
      value: "50+",
      description: "Operator Berpengalaman",
      gradient: "from-purple-600 to-pink-600",
    },
    {
      icon: Shield,
      title: "Armada Siap",
      value: "30+",
      description: "Unit Towing Modern",
      gradient: "from-green-600 to-teal-600",
    },
  ];

  const serviceAreas = [
    "Jakarta & Sekitarnya",
    "Bogor - Depok - Tangerang",
    "Bekasi - Karawang",
    "Bandung & Jawa Barat",
    "Semarang & Jawa Tengah",
    "Surabaya & Jawa Timur",
    "Seluruh Indonesia",
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: '8s' }}
        />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: '10s', animationDelay: '1s' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full text-sm font-bold mb-6 shadow-lg hover:scale-105 transition-transform cursor-pointer">
            <Zap className="w-4 h-4" />
            HUBUNGI KAMI SEKARANG
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Kontak{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              BCB Towing
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Layanan{" "}
            <span className="font-bold text-blue-600">
              Derek Mobil Profesional
            </span>{" "}
            dengan respons cepat dan harga terjangkau. Tim kami siap membantu
            Anda 24 jam sehari, 7 hari seminggu di seluruh Indonesia.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <div
                key={index}
                className={`relative bg-white rounded-3xl p-7 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 cursor-pointer overflow-hidden group ${
                  contact.highlight ? "ring-2 ring-green-500 ring-offset-4" : ""
                } ${mounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-90'}`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${contact.color} transition-opacity duration-300 ${
                    activeCard === index ? 'opacity-5' : 'opacity-0'
                  }`}
                />

                {/* Highlight Badge */}
                {contact.highlight && (
                  <div
                    className={`absolute top-4 right-4 px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full shadow-lg transition-all duration-500 ${
                      mounted ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                    style={{ transitionDelay: '800ms' }}
                  >
                    POPULER
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`w-16 h-16 ${contact.iconBg} ${contact.iconColor} rounded-2xl flex items-center justify-center mb-5 shadow-md group-hover:rotate-[360deg] transition-transform duration-600`}
                >
                  <Icon className="w-7 h-7" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {contact.title}
                </h3>

                {contact.link ? (
                  <a
                    href={contact.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xl font-extrabold bg-gradient-to-r ${contact.color} bg-clip-text text-transparent hover:opacity-80 transition-opacity block mb-2`}
                  >
                    {contact.primary}
                  </a>
                ) : (
                  <p className="text-xl font-extrabold text-gray-900 mb-2">
                    {contact.primary}
                  </p>
                )}

                <p className="text-sm text-gray-600 mb-4 font-medium">
                  {contact.secondary}
                </p>

                {/* Features */}
                <div className="space-y-2.5">
                  {contact.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center text-sm text-gray-700 transition-all duration-500 ${
                        mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'
                      }`}
                      style={{ transitionDelay: `${600 + index * 100 + idx * 50}ms` }}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${contact.color} mr-2.5`}
                      />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Operational Info */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          {operationalInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className={`relative bg-white rounded-3xl p-8 shadow-xl overflow-hidden group hover:scale-105 transition-all duration-500 ${
                  mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                style={{ transitionDelay: `${700 + index * 100}ms` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <div
                    className={`w-20 h-20 bg-gradient-to-br ${info.gradient} rounded-2xl flex items-center justify-center mb-6 text-white shadow-xl`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>

                  <h3 className="text-lg font-bold text-gray-700 mb-3">
                    {info.title}
                  </h3>
                  <p
                    className={`text-5xl font-black bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent mb-2`}
                  >
                    {info.value}
                  </p>
                  <p className="text-gray-600 font-medium">{info.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Service Area */}
        <div
          className={`bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-3xl p-10 shadow-2xl relative overflow-hidden transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '900ms' }}
        >
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Area Jangkauan Layanan
                </h3>
                <p className="text-blue-200">Melayani di seluruh Indonesia</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {serviceAreas.map((area, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:scale-105 hover:bg-white/15 transition-all duration-500 ${
                    mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
                  }`}
                  style={{ transitionDelay: `${1000 + index * 80}ms` }}
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400" />
                  <span className="text-white font-medium text-sm">
                    {area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-6 justify-center items-center mt-16 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '1300ms' }}
        >
          <a
            href="https://wa.me/6289630495291"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold text-lg shadow-2xl overflow-hidden hover:scale-105 transition-transform"
          >
            <MessageCircle className="w-6 h-6" />
            Chat via WhatsApp
          </a>

          <a
            href="tel:+6281234567890"
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white text-gray-900 rounded-2xl font-bold text-lg shadow-xl border-2 border-gray-200 overflow-hidden hover:scale-105 transition-transform"
          >
            <Phone className="w-6 h-6 text-blue-600" />
            Telepon Sekarang
          </a>
        </div>

        {/* Trust Badge */}
        <div
          className={`mt-12 text-center transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '1500ms' }}
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-lg">
            <Shield className="w-5 h-5 text-green-600" />
            <span className="text-gray-700 font-semibold">
              Terpercaya oleh{" "}
              <span className="text-blue-600 font-bold">10,000+</span>{" "}
              Pelanggan
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;