// src/components/Fragments/AboutUs.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Shield,
  Users,
  Clock,
  Target,
  CheckCircle,
  Award,
  MapPin,
  TrendingUp,
  Phone,
  ArrowRight,
  Headphones,
  FileCheck,
  Zap,
} from "lucide-react";

// Professional Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

function AboutUs() {
  const waLink =
    "https://api.whatsapp.com/send/?phone=6289630495291&text=Halo%20BCB%20Towing&type=phone_number&app_absent=0";

  return (
    <div
      id="tentang-kami"
      className="relative py-24 px-4 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden"
    >
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(147,197,253,0.08),transparent_50%)]" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(59, 130, 246) 1px, transparent 0)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Enhanced Header - FIXED */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 rounded-full text-xs font-bold tracking-wider border border-blue-100/50 shadow-sm">
              <Building2 className="w-4 h-4" strokeWidth={2.5} />
              TENTANG KAMI
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-5 tracking-tight px-4"
          >
            BCB Towing
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Penyedia layanan derek kendaraan profesional yang dipercaya di
            Indonesia sejak 2015
          </motion.p>
        </motion.div>

        {/* Enhanced Hero Section with Better Gradient */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-24"
        >
          <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 rounded-3xl overflow-hidden shadow-2xl">
            {/* Subtle Pattern Overlay */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `linear-gradient(30deg, transparent 24%, rgba(255,255,255,.05) 25%, rgba(255,255,255,.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,.05) 75%, rgba(255,255,255,.05) 76%, transparent 77%, transparent)`,
                backgroundSize: "50px 50px",
              }}
            />

            <div className="relative p-12 md:p-16 lg:p-20">
              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-bold mb-8 border border-white/20 shadow-lg">
                  <Award className="w-4 h-4" />
                  Dipercaya Sejak 2015
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
                  Solusi Derek Kendaraan yang Andal untuk Kebutuhan Anda
                </h2>

                <div className="space-y-5 text-blue-50 leading-relaxed mb-12">
                  <p className="text-lg md:text-xl">
                    BCB Towing hadir sejak 2015 untuk memberikan layanan derek
                    kendaraan berkualitas tinggi di Indonesia. Dengan armada
                    modern, teknisi bersertifikat, dan sistem operasional 24/7,
                    kami berkomitmen memberikan solusi cepat dan aman untuk
                    setiap kebutuhan derek Anda.
                  </p>
                  <p className="text-lg md:text-xl">
                    Kami melayani berbagai jenis kendaraan mulai dari mobil
                    penumpang, SUV, hingga kendaraan komersial dengan jangkauan
                    layanan di seluruh Indonesia. Setiap layanan dilengkapi GPS
                    tracking, asuransi all-risk, dan ditangani oleh driver
                    profesional terlatih.
                  </p>
                </div>

                {/* Enhanced Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-10 border-t border-white/20">
                  {[
                    { value: "10.000+", label: "Pelanggan", icon: "👥" },
                    { value: "24/7", label: "Operasional", icon: "🕐" },
                    { value: "20+", label: "Kota", icon: "📍" },
                    { value: "99%", label: "Kepuasan", icon: "⭐" },
                  ].map((stat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1, duration: 0.5 }}
                      className="text-center group"
                    >
                      <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                        {stat.icon}
                      </div>
                      <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                        {stat.value}
                      </div>
                      <div className="text-sm md:text-base text-blue-200 font-medium">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Core Values with Better Colors */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <motion.span
              variants={fadeInUp}
              className="inline-block text-blue-600 text-sm font-bold mb-4 tracking-wider"
            >
              KEUNGGULAN KAMI
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-5"
            >
              Mengapa Memilih BCB Towing
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-gray-600 max-w-2xl mx-auto text-lg md:text-xl"
            >
              Komitmen kami terhadap keunggulan layanan
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Clock,
                title: "Respons Cepat 24/7",
                desc: "Tim standby 24 jam setiap hari untuk merespons kebutuhan darurat Anda dengan waktu tunggu maksimal 30 menit.",
                gradient: "from-blue-500 to-blue-600",
                bgGradient: "from-blue-50 to-blue-100",
                borderColor: "border-blue-200",
                iconColor: "text-blue-600",
              },
              {
                icon: Shield,
                title: "Asuransi Menyeluruh",
                desc: "Perlindungan asuransi all-risk hingga Rp 500 juta untuk setiap kendaraan yang kami layani.",
                gradient: "from-emerald-500 to-emerald-600",
                bgGradient: "from-emerald-50 to-emerald-100",
                borderColor: "border-emerald-200",
                iconColor: "text-emerald-600",
              },
              {
                icon: Users,
                title: "Tim Profesional",
                desc: "Driver bersertifikat dengan pengalaman minimal 5 tahun dan pelatihan safety berkala.",
                gradient: "from-indigo-500 to-indigo-600",
                bgGradient: "from-indigo-50 to-indigo-100",
                borderColor: "border-indigo-200",
                iconColor: "text-indigo-600",
              },
              {
                icon: Headphones,
                title: "Layanan Pelanggan",
                desc: "Customer service yang responsif dan siap membantu menjawab pertanyaan Anda kapan saja.",
                gradient: "from-cyan-500 to-cyan-600",
                bgGradient: "from-cyan-50 to-cyan-100",
                borderColor: "border-cyan-200",
                iconColor: "text-cyan-600",
              },
              {
                icon: FileCheck,
                title: "Transparansi Harga",
                desc: "Sistem pricing yang jelas tanpa biaya tersembunyi. Estimasi biaya diberikan di awal.",
                gradient: "from-purple-500 to-purple-600",
                bgGradient: "from-purple-50 to-purple-100",
                borderColor: "border-purple-200",
                iconColor: "text-purple-600",
              },
              {
                icon: Zap,
                title: "Teknologi Modern",
                desc: "Armada dengan GPS tracking real-time dan sistem booking online yang mudah digunakan.",
                gradient: "from-amber-500 to-amber-600",
                bgGradient: "from-amber-50 to-amber-100",
                borderColor: "border-amber-200",
                iconColor: "text-amber-600",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className={`group bg-white rounded-2xl p-8 border ${item.borderColor} hover:border-transparent hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
              >
                {/* Gradient Background on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                <div className="relative">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${item.bgGradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}
                  >
                    <item.icon
                      className={`w-7 h-7 ${item.iconColor}`}
                      strokeWidth={2.5}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced Vision & Mission */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <motion.span
              variants={fadeInUp}
              className="inline-block text-blue-600 text-sm font-bold mb-4 tracking-wider"
            >
              VISI & MISI
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-gray-900"
            >
              Komitmen Kami
            </motion.h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Vision - Enhanced */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="group bg-white rounded-2xl p-10 lg:p-12 border border-gray-200 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-7 h-7 text-blue-600" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
                Visi
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Menjadi penyedia layanan derek kendaraan terdepan di Indonesia
                dengan standar pelayanan internasional, teknologi modern, dan
                jaringan terluas yang dapat diandalkan oleh seluruh masyarakat.
              </p>
            </motion.div>

            {/* Mission - Enhanced */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="group bg-white rounded-2xl p-10 lg:p-12 border border-gray-200 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle
                  className="w-7 h-7 text-blue-600"
                  strokeWidth={2.5}
                />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Misi
              </h3>
              <ul className="space-y-4">
                {[
                  "Memberikan layanan derek 24/7 dengan respons maksimal 30 menit",
                  "Menyediakan armada terawat dengan teknologi terkini",
                  "Melatih dan mensertifikasi tim dengan standar profesional",
                  "Menjamin keamanan kendaraan dengan asuransi all-risk",
                  "Membangun kepercayaan melalui transparansi dan integritas",
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3.5"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-600 leading-relaxed">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Enhanced Coverage Area */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <motion.span
              variants={fadeInUp}
              className="inline-block text-blue-600 text-sm font-bold mb-4 tracking-wider"
            >
              JANGKAUAN LAYANAN
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-gray-900"
            >
              Area Operasional
            </motion.h2>
          </div>

          <motion.div
            variants={fadeInUp}
            className="bg-white rounded-2xl p-10 lg:p-12 border border-gray-200 shadow-lg"
          >
            <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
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
                      className={`w-10 h-10 bg-gradient-to-br ${area.gradient} rounded-lg flex items-center justify-center shadow-md`}
                    >
                      <MapPin
                        className="w-5 h-5 text-white"
                        strokeWidth={2.5}
                      />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {area.region}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {area.cities.map((city, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-colors group"
                      >
                        <div
                          className={`w-2 h-2 rounded-full bg-gradient-to-r ${area.gradient} group-hover:scale-125 transition-transform`}
                        />
                        <span className="text-sm font-medium">{city}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-10 border-t border-gray-200">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-100">
                <p className="text-center text-gray-700 text-base">
                  <strong className="text-gray-900 font-bold">
                    Network Partner:
                  </strong>{" "}
                  Tersedia di 50+ kota lainnya melalui jaringan mitra terpercaya
                  kami
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Enhanced CTA with Better Gradient */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 rounded-3xl p-12 md:p-16 lg:p-20 text-center text-white shadow-2xl overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/10 rounded-full -ml-32 -mb-32 blur-3xl" />

          <div className="relative">
            <div className="w-20 h-20 bg-white/15 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl">
              <Phone className="w-10 h-10" strokeWidth={2} />
            </div>

            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Butuh Layanan Derek Sekarang?
            </h3>
            <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Tim kami siap membantu Anda 24/7. Hubungi sekarang untuk respons
              cepat dan profesional.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-blue-600 px-10 py-5 rounded-xl font-bold hover:bg-blue-50 hover:scale-105 transition-all shadow-xl text-lg"
              >
                Hubungi Kami
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-10 py-5 rounded-xl font-bold hover:bg-white/20 transition-all text-lg"
              >
                Chat WhatsApp
              </a>
            </div>

            <div className="pt-10 border-t border-white/20">
              <div className="flex flex-wrap justify-center gap-8 text-base text-blue-100">
                <div className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Gratis Konsultasi</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Harga Transparan</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Respons Cepat</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AboutUs;
