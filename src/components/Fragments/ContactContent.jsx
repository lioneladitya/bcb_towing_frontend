import React, { useState, useEffect } from "react";
import BackgroundBlob from "../Elements/Background/BackgroundBlob";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  MessageCircle,
  Shield,
  Navigation,
} from "lucide-react";

const MotionWrapper = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      } ${className}`}
    >
      {children}
    </div>
  );
};

const Contact = () => {
  const [activeCard, setActiveCard] = useState(null);

  // Load Montserrat font
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => {
      if (document.head.contains(link)) document.head.removeChild(link);
    };
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      title: "Telepon",
      primary: "+62 821-8365-1773",
      secondary: "Layanan 24/7",
      color: "from-blue-500 to-blue-600",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      link: "tel:+6282183651773",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      primary: "+62 821-8365-1773",
      secondary: "Chat Langsung",
      color: "from-green-500 to-emerald-600",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      link: "https://wa.me/6282183651773",
      highlight: true,
      isWhatsApp: true,
    },
    {
      icon: Mail,
      title: "Email",
      primary: "info@bcbtowing.co.id",
      secondary: "Pertanyaan & Kerjasama",
      color: "from-purple-500 to-pink-600",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      link: "mailto:info@bcbtowing.co.id",
    },
    {
      icon: MapPin,
      title: "Lokasi",
      primary: "Bandar Lampung",
      secondary: "Jl. Ryacudu, Harapan Jaya",
      color: "from-orange-500 to-red-600",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      link: "https://maps.app.goo.gl/VVt8R3jLzWyDpj347",
    },
  ];

  const serviceAreas = [
    "Lampung",
    "Jakarta & Jabodetabek",
    "Palembang",
    "Jambi",
    "Bengkulu",
    "Sumatera Barat",
    "Sumatera Utara",
    "Jawa Barat",
    "Jawa Tengah",
    "Jawa Timur",
    "Kalimantan",
    "Seluruh Indonesia",
  ];

  return (
    <section
      className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <BackgroundBlob />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <MotionWrapper delay={0}>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-6 shadow-sm border border-blue-200/50">
              <MessageCircle className="w-4 h-4" />
              HUBUNGI KAMI
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-5 tracking-tight">
              Kontak{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                BCB Towing
              </span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Siap membantu Anda kapan saja dengan layanan derek yang cepat dan
              profesional
            </p>
          </div>
        </MotionWrapper>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <MotionWrapper key={index} delay={100 + index * 60}>
                <div
                  className={`relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border overflow-hidden group cursor-pointer ${
                    contact.highlight
                      ? "border-green-500 ring-2 ring-green-100"
                      : "border-gray-100"
                  }`}
                  onMouseEnter={() => setActiveCard(index)}
                  onMouseLeave={() => setActiveCard(null)}
                >
                  {/* Overlay Animation */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${
                      contact.color
                    } transition-opacity duration-300 ${
                      activeCard === index ? "opacity-5" : "opacity-0"
                    }`}
                  />

                  {/* Highlight Badge */}
                  {contact.highlight && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-green-500 text-white text-xs font-bold rounded-full shadow-md">
                      POPULER
                    </div>
                  )}

                  {/* Icon with Rotation Animation */}
                  <div
                    className={`w-14 h-14 ${contact.iconBg} ${contact.iconColor} rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:rotate-[360deg] transition-transform duration-500`}
                  >
                    {contact.isWhatsApp ? (
                      <svg
                        className="w-7 h-7"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                    ) : (
                      <Icon className="w-7 h-7" />
                    )}
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2 relative z-10">
                    {contact.title}
                  </h3>

                  {contact.link ? (
                    <a
                      href={contact.link}
                      target={
                        contact.link.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        contact.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={`text-lg font-semibold bg-gradient-to-r ${contact.color} bg-clip-text text-transparent hover:opacity-80 transition-opacity block mb-1 relative z-10`}
                    >
                      {contact.primary}
                    </a>
                  ) : (
                    <p className="text-lg font-semibold text-gray-900 mb-1 relative z-10">
                      {contact.primary}
                    </p>
                  )}

                  <p className="text-sm text-gray-600 relative z-10">
                    {contact.secondary}
                  </p>
                </div>
              </MotionWrapper>
            );
          })}
        </div>

        {/* Map Section */}
        <MotionWrapper delay={400}>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-16 overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Lokasi Kantor Kami
                </h3>
                <p className="text-gray-600">
                  Jl. Ryacudu, Harapan Jaya, Kec. Sukarame, Bandar Lampung
                </p>
              </div>
            </div>

            {/* Google Maps Embed - DENGAN PIN BCB TOWING */}
            <div className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-lg border border-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.32576490546!2d105.30065259999999!3d-5.3671842000000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e40db0003791e19%3A0xce526cabc99481d7!2sBcb%20Towing!5e0!3m2!1sid!2sid!4v1764824726819!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi BCB Towing - Bandar Lampung"
              ></iframe>

              {/* Floating Button - Buka di Google Maps */}
              <a
                href="https://maps.app.goo.gl/VVt8R3jLzWyDpj347"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-white hover:bg-blue-600 text-gray-900 hover:text-white px-4 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 font-semibold group z-10"
              >
                <Navigation className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
                <span className="hidden sm:inline">Buka di Google Maps</span>
                <span className="sm:hidden">Maps</span>
              </a>
            </div>

            {/* Alamat Lengkap */}
            <div className="mt-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-100">
              <p className="text-sm font-semibold text-gray-900 mb-1">
                Alamat Lengkap:
              </p>
              <p className="text-sm text-gray-700">
                J8M2+46Q, Jl. Ryacudu, Harapan Jaya, Kec. Sukarame, Kota Bandar
                Lampung, Lampung 35131
              </p>
            </div>
          </div>
        </MotionWrapper>

        {/* Info Section */}
        <MotionWrapper delay={500}>
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100 mb-16">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Jam Operasional */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Jam Operasional
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-semibold text-gray-900">
                      24 Jam / 7 Hari
                    </span>
                    <br />
                    Siap melayani kapan saja Anda membutuhkan
                  </p>
                </div>
              </div>
              {/* Area Layanan Preview */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Area Layanan
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-semibold text-gray-900">
                      Seluruh Indonesia
                    </span>
                    <br />
                    Berkantor di Bandar Lampung
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionWrapper>

        {/* Service Area Detail */}
        <MotionWrapper delay={600}>
          <div className="bg-white rounded-2xl p-10 shadow-lg border border-gray-100 mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Area Jangkauan Layanan
                </h3>
                <p className="text-gray-600">
                  Berkantor di Lampung, melayani seluruh Indonesia
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {serviceAreas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:scale-150 transition-transform duration-300" />
                  <span className="text-gray-900 font-medium text-sm">
                    {area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* CTA Section */}
        <MotionWrapper delay={700}>
          <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-2xl shadow-2xl p-12 text-center text-white">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />

            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Butuh Bantuan Sekarang?
              </h3>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                Hubungi kami untuk layanan derek yang cepat dan profesional
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/6282183651773"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105"
                >
                  <svg
                    className="w-5 h-5 text-green-600 group-hover:rotate-12 transition-transform duration-300"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Chat WhatsApp
                </a>

                <a
                  href="tel:+6282183651773"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white rounded-xl font-semibold hover:bg-white/20 transition-all hover:scale-105"
                >
                  <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  Telepon Sekarang
                </a>
              </div>
            </div>
          </div>
        </MotionWrapper>

        {/* Trust Badge */}
        <MotionWrapper delay={800}>
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer border border-gray-100">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-gray-700 font-semibold">
                Terpercaya & Profesional sejak 2015
              </span>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default Contact;
