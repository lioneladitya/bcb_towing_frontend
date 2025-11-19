// src/components/Fragments/TentangkamiContent.jsx
import React, { useState, useEffect } from "react";
import BackgroundBlob from "../Elements/Background/BackgroundBlob";
import { Building2 } from "lucide-react";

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

function TentangkamiContent() {
  const waLink =
    "https://api.whatsapp.com/send/?phone=6289630495291&text&type=phone_number&app_absent=0";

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

  return (
    <div
      id="tentangkami"
      className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <BackgroundBlob />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <MotionWrapper delay={0}>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-6 shadow-sm border border-blue-200/50">
              <Building2 className="w-4 h-4" />
              TENTANG KAMI
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-5 tracking-tight">
              Tentang{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                BCB Towing
              </span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Mitra terpercaya untuk layanan derek kendaraan sejak 2010
            </p>
          </div>
        </MotionWrapper>

        {/* Hero Section */}
        <MotionWrapper delay={100}>
          <div className="mb-20 bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-gray-100">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Logo */}
              <div className="flex justify-center">
                <img
                  src="/images/logo_bcb.png"
                  alt="BCB Towing Logo"
                  className="w-full max-w-[280px] h-auto object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/300x180/0ea5e9/ffffff?text=BCB+Towing";
                  }}
                />
              </div>

              {/* Content */}
              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Profesional & Terpercaya
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Sejak tahun 2010, BCB Towing telah menjadi mitra terpercaya
                  bagi ribuan pengguna kendaraan di seluruh Indonesia. Dengan
                  armada modern, tim profesional, dan layanan 24 jam, kami siap
                  membantu kapan pun kendaraan Anda mengalami masalah di jalan.
                </p>
                <div className="border-l-4 border-blue-500 pl-4 py-2 bg-blue-50/50">
                  <p className="text-gray-600 italic">
                    "Layanan darurat bukan hanya soal cepat, tapi juga
                    kepedulian. Setiap panggilan Anda adalah prioritas utama
                    kami."
                  </p>
                </div>
                <a
                  href="/legalitas"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  Lihat Legalitas Kami
                </a>
              </div>
            </div>
          </div>
        </MotionWrapper>

        {/* Visi & Misi */}
        <MotionWrapper delay={200}>
          <div className="mb-20">
            <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              Visi & Misi
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">Visi</h4>
                <p className="text-gray-600 leading-relaxed">
                  Menjadi penyedia jasa derek kendaraan tercepat, terbaik, dan
                  paling terpercaya di seluruh Indonesia dengan standar
                  pelayanan internasional.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">🚀</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">Misi</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    Memberikan layanan 24 jam tanpa henti
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    Menyediakan armada modern dan terawat
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    Melatih tim teknis profesional dan ramah
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    Menjamin keamanan dan kenyamanan pelanggan
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </MotionWrapper>

        {/* Nilai Perusahaan */}
        <MotionWrapper delay={300}>
          <div className="mb-20">
            <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              Nilai Kami
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "⚡",
                  title: "Cepat",
                  desc: "Respon dalam 15 menit setelah panggilan",
                },
                {
                  icon: "🛡️",
                  title: "Profesional",
                  desc: "Tim berpengalaman dan bersertifikat",
                },
                {
                  icon: "💎",
                  title: "Terjangkau",
                  desc: "Harga transparan tanpa biaya tersembunyi",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-shadow"
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* Statistik */}
        <MotionWrapper delay={400}>
          <div className="mb-20">
            <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              Pencapaian Kami
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: "1.000+", label: "Pelanggan Puas" },
                { number: "24/7", label: "Layanan Nonstop" },
                { number: "20+", label: "Kota Pelayanan" },
                { number: "99%", label: "Tingkat Kepuasan" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-6 text-center border border-gray-100"
                >
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* CTA */}
        <MotionWrapper delay={500}>
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl shadow-xl p-12 text-center text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Siap Mendapatkan Layanan Terbaik?
            </h3>
            <p className="text-blue-50 text-lg mb-8 max-w-2xl mx-auto">
              Hubungi kami sekarang dan rasakan perbedaan layanan profesional
              dari BCB Towing
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                📞 Telepon Sekarang
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
              >
                💬 Kirim Pesan
              </a>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </div>
  );
}

export default TentangkamiContent;
