// src/components/Fragments/TentangkamiContent.jsx
import React, { useState, useEffect } from "react";
import BackgroundBlob from "../Elements/Background/BackgroundBlob";
import {
  Building2,
  Award,
  Users,
  Shield,
  Clock,
  MapPin,
  Truck,
  Wrench,
  Phone,
  CheckCircle,
  Star,
  TrendingUp,
  ArrowRight,
  Zap,
  Heart,
  Target,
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

function TentangkamiContent() {
  const waLink =
    "https://api.whatsapp.com/send/?phone=6289630495291&text&type=phone_number&app_absent=0";

  // Load Montserrat Font
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => {
      if (document.head.contains(link)) document.head.removeChild(link);
    };
  }, []);

  return (
    <div
      id="tentangkami"
      className="relative py-24 px-4 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/20"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <BackgroundBlob />

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-blue-100/40 to-cyan-100/40 rounded-full blur-3xl -z-0 opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-purple-100/30 to-pink-100/30 rounded-full blur-3xl -z-0 opacity-50"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Premium Header Section */}
        <MotionWrapper delay={0}>
          <div className="text-center mb-28">
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-xl text-blue-600 px-6 py-3 rounded-full text-xs font-bold mb-10 shadow-lg border border-blue-100/50 hover:shadow-xl transition-all duration-300">
              <Building2 className="w-4 h-4" strokeWidth={2.5} />
              <span className="tracking-wider">TENTANG KAMI</span>
            </div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-8 tracking-tight leading-none">
              Tentang{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
                  BCB Towing
                </span>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-transparent rounded-full"></div>
              </span>
            </h1>
            <p className="text-gray-600 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed font-light">
              Partner terpercaya untuk solusi derek kendaraan profesional sejak
              2015
            </p>
            <p className="text-gray-500 text-base mt-4 font-medium">
              Melayani dengan hati • Merespon dengan cepat • Dipercaya ribuan
              pelanggan
            </p>
          </div>
        </MotionWrapper>

        {/* Premium Hero Section */}
        <MotionWrapper delay={100}>
          <div className="mb-32 bg-white rounded-[32px] shadow-2xl overflow-hidden border border-gray-100/50 hover:shadow-3xl transition-shadow duration-500">
            <div className="grid lg:grid-cols-5 gap-0">
              {/* Premium Logo Section */}
              <div className="lg:col-span-2 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 p-16 flex flex-col justify-center items-center relative overflow-hidden">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
                  <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-300 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                </div>

                {/* Logo Container */}
                <div className="relative z-10 bg-white/15 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl hover:scale-105 transition-transform duration-500">
                  <img
                    src="/images/logo_bcb.png"
                    alt="BCB Towing Logo"
                    className="w-full max-w-[300px] h-auto object-contain drop-shadow-2xl"
                    style={{
                      background: "white",
                      borderRadius: "50%", // Membuat bulat sempurna
                      padding: "20px", // Spacing di dalam lingkaran
                    }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://placehold.co/300x180/0ea5e9/ffffff?text=BCB+Towing";
                    }}
                  />
                </div>

                {/* Trust Badge */}
                <div className="mt-8 relative z-10">
                  <div className="inline-flex items-center gap-2.5 bg-white/20 backdrop-blur-sm px-5 py-3 rounded-full border border-white/30 shadow-lg">
                    <Star className="w-5 h-5 text-yellow-300 fill-yellow-300 animate-pulse" />
                    <span className="text-white font-bold text-sm tracking-wide">
                      Terpercaya Sejak 2015
                    </span>
                    <div className="flex gap-0.5 ml-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Premium Content Section */}
              <div className="lg:col-span-3 p-12 md:p-16 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-600 px-5 py-2.5 rounded-full text-xs font-bold mb-8 w-fit border border-blue-100">
                  <Award className="w-4 h-4" strokeWidth={2.5} />
                  <span className="tracking-wider">
                    PROFESIONAL & BERPENGALAMAN
                  </span>
                </div>

                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
                  Solusi Derek Kendaraan{" "}
                  <span className="text-blue-600">Terpercaya</span> di Indonesia
                </h2>

                <div className="space-y-6 mb-10">
                  <p className="text-gray-600 leading-relaxed text-lg font-light">
                    BCB Towing adalah perusahaan jasa derek kendaraan yang telah
                    melayani ribuan pelanggan sejak tahun 2015. Dengan armada
                    modern, teknisi bersertifikat, dan sistem operasional 24/7,
                    kami berkomitmen memberikan solusi cepat dan aman untuk
                    setiap kebutuhan derek kendaraan Anda.
                  </p>
                  <p className="text-gray-600 leading-relaxed text-lg font-light">
                    Kami melayani berbagai jenis kendaraan mulai dari mobil
                    penumpang, SUV, hingga kendaraan komersial dengan jangkauan
                    layanan di seluruh Indonesia. Setiap armada dilengkapi
                    dengan GPS tracking, asuransi all-risk, dan ditangani oleh
                    driver profesional yang telah terlatih.
                  </p>
                </div>

                {/* Premium Quote Box */}
                <div className="relative bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 border-l-4 border-blue-600 pl-8 pr-6 py-6 rounded-r-2xl">
                  <div className="absolute -left-3 top-6 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <p className="text-gray-800 italic font-medium leading-relaxed text-base mb-3">
                    "Kami tidak hanya menderek kendaraan, tapi memberikan
                    ketenangan pikiran kepada setiap pelanggan di saat mereka
                    membutuhkan."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-1 bg-gradient-to-r from-blue-600 to-transparent rounded-full"></div>
                    <p className="text-blue-600 font-bold text-sm tracking-wide">
                      TIM BCB TOWING
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionWrapper>

        {/* Premium Why Choose Us */}
        <MotionWrapper delay={150}>
          <div className="mb-32">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-xl text-blue-600 px-6 py-3 rounded-full text-xs font-bold mb-8 shadow-lg border border-blue-100/50">
                <Zap className="w-4 h-4" strokeWidth={2.5} />
                <span className="tracking-wider">KEUNGGULAN KAMI</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Kenapa Memilih{" "}
                <span className="text-blue-600">BCB Towing?</span>
              </h2>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto font-light">
                Keunggulan yang membuat kami berbeda dari kompetitor
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Clock,
                  title: "Respon Cepat 24/7",
                  desc: "Tim siaga 24 jam sehari, 7 hari seminggu. Respon maksimal 30 menit setelah panggilan darurat Anda.",
                  gradient: "from-blue-500 via-blue-600 to-cyan-500",
                  iconBg: "from-blue-50 to-cyan-50",
                  iconColor: "text-blue-600",
                  borderColor: "border-blue-200/50",
                },
                {
                  icon: Shield,
                  title: "Asuransi All-Risk",
                  desc: "Setiap kendaraan yang kami derek dilindungi asuransi hingga Rp 500 juta untuk keamanan maksimal.",
                  gradient: "from-emerald-500 via-teal-600 to-emerald-500",
                  iconBg: "from-emerald-50 to-teal-50",
                  iconColor: "text-emerald-600",
                  borderColor: "border-emerald-200/50",
                },
                {
                  icon: Users,
                  title: "Driver Profesional",
                  desc: "Tim driver bersertifikat dengan pengalaman minimal 5 tahun dan pelatihan safety berkala.",
                  gradient: "from-purple-500 via-pink-600 to-purple-500",
                  iconBg: "from-purple-50 to-pink-50",
                  iconColor: "text-purple-600",
                  borderColor: "border-purple-200/50",
                },
                {
                  icon: Truck,
                  title: "Armada Modern",
                  desc: "Fleet kendaraan derek terbaru dengan teknologi hidrolik canggih dan GPS tracking real-time.",
                  gradient: "from-orange-500 via-red-600 to-orange-500",
                  iconBg: "from-orange-50 to-red-50",
                  iconColor: "text-orange-600",
                  borderColor: "border-orange-200/50",
                },
                {
                  icon: MapPin,
                  title: "Jangkauan Luas",
                  desc: "Melayani 20+ kota di Indonesia dengan network partner di seluruh provinsi.",
                  gradient: "from-cyan-500 via-blue-600 to-cyan-500",
                  iconBg: "from-cyan-50 to-blue-50",
                  iconColor: "text-cyan-600",
                  borderColor: "border-cyan-200/50",
                },
                {
                  icon: TrendingUp,
                  title: "Harga Transparan",
                  desc: "Sistem pricing yang jelas tanpa biaya tersembunyi. Pembayaran bisa cash atau transfer.",
                  gradient: "from-yellow-500 via-orange-600 to-yellow-500",
                  iconBg: "from-yellow-50 to-orange-50",
                  iconColor: "text-yellow-600",
                  borderColor: "border-yellow-200/50",
                },
              ].map((item, index) => (
                <MotionWrapper key={index} delay={200 + index * 50}>
                  <div
                    className={`group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-10 border ${item.borderColor} transition-all duration-500 hover:-translate-y-3 overflow-hidden`}
                  >
                    {/* Hover Gradient Background */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                    ></div>

                    {/* Decorative Corner */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative z-10">
                      {/* Premium Icon */}
                      <div
                        className={`w-20 h-20 bg-gradient-to-br ${item.iconBg} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg border ${item.borderColor}`}
                      >
                        <item.icon
                          className={`w-10 h-10 ${item.iconColor}`}
                          strokeWidth={2}
                        />
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-base font-light">
                        {item.desc}
                      </p>

                      {/* Hover Arrow */}
                      <div className="mt-6 flex items-center gap-2 text-blue-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span>Selengkapnya</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </MotionWrapper>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* Premium Visi & Misi */}
        <MotionWrapper delay={200}>
          <div className="mb-32">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-xl text-blue-600 px-6 py-3 rounded-full text-xs font-bold mb-8 shadow-lg border border-blue-100/50">
                <Target className="w-4 h-4" strokeWidth={2.5} />
                <span className="tracking-wider">VISI & MISI</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Visi & Misi Kami
              </h2>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto font-light">
                Komitmen kami dalam memberikan layanan terbaik
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-10">
              {/* Premium Visi Card */}
              <div className="group relative bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 rounded-[32px] shadow-2xl p-14 text-white overflow-hidden hover:shadow-3xl transition-all duration-500">
                {/* Animated Background Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 group-hover:scale-125 transition-transform duration-1000"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-300/20 rounded-full -ml-24 -mb-24 group-hover:scale-125 transition-transform duration-1000"></div>
                <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-blue-400/20 rounded-full -translate-x-1/2 -translate-y-1/2 group-hover:rotate-180 transition-transform duration-1000"></div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mb-8 border border-white/30 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <span className="text-5xl">🎯</span>
                  </div>

                  <h3 className="text-4xl font-black mb-8">Visi</h3>
                  <p className="text-blue-50 leading-relaxed text-lg font-light">
                    Menjadi penyedia jasa derek kendaraan terdepan di Indonesia
                    dengan standar pelayanan internasional, teknologi terkini,
                    dan jaringan terluas yang dapat diandalkan oleh seluruh
                    masyarakat Indonesia kapan pun dan di mana pun.
                  </p>
                </div>
              </div>

              {/* Premium Misi Card */}
              <div className="bg-white rounded-[32px] shadow-2xl p-14 border border-gray-100/50 hover:shadow-3xl transition-all duration-500">
                {/* Icon */}
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center mb-8 shadow-xl hover:scale-110 hover:rotate-6 transition-all duration-500">
                  <span className="text-5xl">🚀</span>
                </div>

                <h3 className="text-4xl font-black text-gray-900 mb-8">Misi</h3>
                <ul className="space-y-5">
                  {[
                    "Memberikan layanan derek 24/7 dengan respon time maksimal 30 menit",
                    "Menyediakan armada modern yang terawat dengan teknologi terkini",
                    "Melatih dan mensertifikasi seluruh tim dengan standar internasional",
                    "Menjamin keamanan kendaraan pelanggan dengan asuransi all-risk",
                    "Membangun jaringan layanan di seluruh kota besar Indonesia",
                    "Memberikan harga transparan dan kompetitif untuk semua layanan",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4 group">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mt-0.5 shadow-md group-hover:scale-110 transition-transform">
                        <CheckCircle
                          className="w-4 h-4 text-white"
                          strokeWidth={3}
                        />
                      </div>
                      <span className="text-gray-700 text-base leading-relaxed font-light group-hover:text-gray-900 transition-colors">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </MotionWrapper>

        {/* Premium Services Section */}
        <MotionWrapper delay={300}>
          <div className="mb-32">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-xl text-blue-600 px-6 py-3 rounded-full text-xs font-bold mb-8 shadow-lg border border-blue-100/50">
                <Wrench className="w-4 h-4" strokeWidth={2.5} />
                <span className="tracking-wider">LAYANAN KAMI</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Layanan <span className="text-blue-600">Lengkap</span> Kami
              </h2>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto font-light">
                Berbagai solusi derek untuk setiap kebutuhan Anda
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: "🚗",
                  title: "Single Towing",
                  desc: "Derek individual untuk mobil penumpang, SUV, dan kendaraan ringan dengan penanganan extra hati-hati",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  icon: "🚛",
                  title: "Car Carrier Towing",
                  desc: "Transportasi multi-kendaraan hingga 8 unit sekaligus, ideal untuk dealer dan rental mobil",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  icon: "🔧",
                  title: "Roadside Assistance",
                  desc: "Bantuan darurat di jalan: ban kempes, aki soak, kehabisan bensin, dan lockout",
                  color: "from-emerald-500 to-teal-500",
                },
                {
                  icon: "🏢",
                  title: "Corporate Fleet",
                  desc: "Paket layanan khusus untuk perusahaan dengan armada kendaraan operasional",
                  color: "from-orange-500 to-red-500",
                },
                {
                  icon: "🚨",
                  title: "Emergency Towing",
                  desc: "Layanan derek darurat 24/7 untuk kondisi kecelakaan atau breakdown mendadak",
                  color: "from-red-500 to-pink-500",
                },
                {
                  icon: "📦",
                  title: "Long Distance Towing",
                  desc: "Derek jarak jauh antar kota dengan GPS tracking dan update berkala",
                  color: "from-cyan-500 to-blue-500",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-10 text-center border border-gray-100/50 transition-all duration-500 hover:-translate-y-3 overflow-hidden"
                >
                  {/* Gradient Background on Hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  ></div>

                  <div className="relative z-10">
                    {/* Emoji Icon with Background */}
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                      <span className="text-6xl">{item.icon}</span>
                    </div>

                    <h4 className="text-2xl font-bold text-gray-900 mb-4">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-base leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* Premium Values Section */}
        <MotionWrapper delay={350}>
          <div className="mb-32">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-xl text-blue-600 px-6 py-3 rounded-full text-xs font-bold mb-8 shadow-lg border border-blue-100/50">
                <Heart className="w-4 h-4" strokeWidth={2.5} />
                <span className="tracking-wider">NILAI KAMI</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Nilai-Nilai <span className="text-blue-600">Kami</span>
              </h2>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto font-light">
                Prinsip yang menjadi fondasi setiap layanan kami
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: "⚡",
                  title: "Cepat",
                  desc: "Respon dalam 15-30 menit setelah panggilan masuk",
                  gradient: "from-yellow-400 via-orange-500 to-yellow-400",
                },
                {
                  icon: "🛡️",
                  title: "Aman",
                  desc: "Asuransi all-risk dan prosedur safety ketat",
                  gradient: "from-emerald-400 via-teal-500 to-emerald-400",
                },
                {
                  icon: "💎",
                  title: "Terpercaya",
                  desc: "Transparansi harga dan kualitas layanan terjamin",
                  gradient: "from-blue-400 via-cyan-500 to-blue-400",
                },
                {
                  icon: "❤️",
                  title: "Peduli",
                  desc: "Melayani dengan empati dan profesionalisme tinggi",
                  gradient: "from-pink-400 via-rose-500 to-pink-400",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-10 text-center border border-gray-100/50 transition-all duration-500 hover:-translate-y-3 overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  ></div>

                  <div className="relative z-10">
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                      <span className="text-6xl">{item.icon}</span>
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-base font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* Premium Stats Section */}
        <MotionWrapper delay={400}>
          <div className="mb-32">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-xl text-blue-600 px-6 py-3 rounded-full text-xs font-bold mb-8 shadow-lg border border-blue-100/50">
                <TrendingUp className="w-4 h-4" strokeWidth={2.5} />
                <span className="tracking-wider">PENCAPAIAN</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Pencapaian <span className="text-blue-600">Kami</span>
              </h2>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto font-light">
                Angka yang membuktikan dedikasi kami
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  number: "10,000+",
                  label: "Pelanggan Puas",
                  icon: Users,
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  number: "24/7",
                  label: "Layanan Nonstop",
                  icon: Clock,
                  color: "from-purple-500 to-pink-500",
                },
                {
                  number: "20+",
                  label: "Kota Dilayani",
                  icon: MapPin,
                  color: "from-emerald-500 to-teal-500",
                },
                {
                  number: "99%",
                  label: "Tingkat Kepuasan",
                  icon: Star,
                  color: "from-orange-500 to-red-500",
                },
              ].map((stat, index) => (
                <MotionWrapper key={index} delay={450 + index * 50}>
                  <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-10 text-center border border-gray-100/50 transition-all duration-500 hover:-translate-y-3 overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                    ></div>

                    <div className="relative z-10">
                      <div
                        className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                      >
                        <stat.icon
                          className="w-8 h-8 text-white"
                          strokeWidth={2}
                        />
                      </div>
                      <div
                        className={`text-5xl md:text-6xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-4`}
                      >
                        {stat.number}
                      </div>
                      <div className="text-gray-600 text-sm font-bold uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </MotionWrapper>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* Premium Coverage Area */}
        <MotionWrapper delay={450}>
          <div className="mb-32">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-xl text-blue-600 px-6 py-3 rounded-full text-xs font-bold mb-8 shadow-lg border border-blue-100/50">
                <MapPin className="w-4 h-4" strokeWidth={2.5} />
                <span className="tracking-wider">JANGKAUAN</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Area <span className="text-blue-600">Layanan</span>
              </h2>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto font-light">
                Jangkauan layanan kami di seluruh Indonesia
              </p>
            </div>

            <div className="bg-white rounded-[32px] shadow-2xl p-14 border border-gray-100/50">
              <div className="grid md:grid-cols-3 gap-12">
                {[
                  {
                    region: "Jawa",
                    cities: [
                      "Jakarta",
                      "Bandung",
                      "Semarang",
                      "Surabaya",
                      "Yogyakarta",
                      "Malang",
                    ],
                    gradient: "from-blue-500 to-cyan-500",
                  },
                  {
                    region: "Sumatera",
                    cities: [
                      "Medan",
                      "Palembang",
                      "Lampung",
                      "Pekanbaru",
                      "Padang",
                      "Aceh",
                    ],
                    gradient: "from-emerald-500 to-teal-500",
                  },
                  {
                    region: "Kalimantan & Lainnya",
                    cities: [
                      "Balikpapan",
                      "Pontianak",
                      "Makassar",
                      "Bali",
                      "Manado",
                      "Lombok",
                    ],
                    gradient: "from-purple-500 to-pink-500",
                  },
                ].map((area, index) => (
                  <div key={index}>
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className={`w-12 h-12 bg-gradient-to-br ${area.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <MapPin
                          className="w-6 h-6 text-white"
                          strokeWidth={2}
                        />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {area.region}
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {area.cities.map((city, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-3 text-gray-600 text-base group hover:text-gray-900 transition-colors"
                        >
                          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform">
                            <CheckCircle
                              className="w-3 h-3 text-white"
                              strokeWidth={3}
                            />
                          </div>
                          <span className="font-medium">{city}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-12 border-t border-gray-200">
                <div className="text-center bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 rounded-2xl p-8 border border-blue-100/50">
                  <p className="text-gray-700 text-base font-medium">
                    <span className="text-2xl mr-2">📍</span>
                    <strong className="text-blue-600">
                      Network Partner:
                    </strong>{" "}
                    Tersedia di 50+ kota lainnya melalui jaringan mitra
                    terpercaya kami di seluruh Indonesia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionWrapper>

        {/* Premium CTA */}
        <MotionWrapper delay={500}>
          <div className="relative bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-600 rounded-[32px] shadow-2xl p-16 md:p-20 text-center text-white overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300 rounded-full translate-x-1/2 translate-y-1/2 animate-pulse"></div>
            </div>

            <div className="relative z-10">
              <div className="w-24 h-24 mx-auto mb-8 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center border border-white/30 shadow-2xl">
                <Phone
                  className="w-12 h-12 text-white animate-pulse"
                  strokeWidth={2}
                />
              </div>

              <h3 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                Butuh Bantuan Derek Sekarang?
              </h3>
              <p className="text-blue-50 text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed font-light">
                Tim kami siaga 24/7 untuk membantu Anda. Respon cepat dalam 30
                menit!
              </p>

              <div className="flex flex-wrap justify-center gap-6 mb-10">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-10 py-5 bg-white text-blue-600 font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all hover:-translate-y-2 flex items-center gap-3 text-lg"
                >
                  <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                  Hubungi Sekarang
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 border-2 border-white text-white font-bold rounded-2xl hover:bg-white/10 backdrop-blur-sm transition-all hover:-translate-y-2 flex items-center gap-3 text-lg"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Chat WhatsApp
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="flex flex-wrap justify-center gap-8 text-blue-100 text-sm font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Gratis Konsultasi</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Harga Transparan</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Respon Kilat</span>
                </div>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </div>
  );
}

export default TentangkamiContent;
