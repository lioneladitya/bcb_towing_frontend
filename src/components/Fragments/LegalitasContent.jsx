// src/components/Fragments/LegalitasContent.jsx
import React, { useState, useEffect } from "react";
import BackgroundBlob from "../Elements/Background/BackgroundBlob";
import { ShieldCheck } from "lucide-react";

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

function LegalitasContent() {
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

  const legalDocuments = [
    {
      id: 1,
      title: "Surat Izin Usaha Perdagangan (SIUP)",
      description:
        "Dikeluarkan oleh Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu Kota Bandar Lampung.",
      image: "/images/legalitas/siup.jpg",
      validUntil: "Berlaku hingga: 2028",
    },
    {
      id: 2,
      title: "Nomor Pokok Wajib Pajak (NPWP)",
      description:
        "Nomor identitas wajib pajak resmi dari Direktorat Jenderal Pajak Republik Indonesia.",
      image: "/images/legalitas/npwp.jpg",
      validUntil: "Berlaku seumur hidup",
    },
    {
      id: 3,
      title: "Akta Pendirian Perusahaan",
      description:
        "Akta notaris resmi yang menyatakan berdirinya PT Indo Towing Sejahtera.",
      image: "/images/legalitas/akta.jpg",
      validUntil: "Berlaku seumur hidup",
    },
    {
      id: 4,
      title: "Izin Operasional Jasa Towing",
      description:
        "Izin resmi dari Kementerian Perhubungan Republik Indonesia untuk operasional jasa derek kendaraan.",
      image: "/images/legalitas/izin-operasional.jpg",
      validUntil: "Berlaku hingga: 2027",
    },
    {
      id: 5,
      title: "Sertifikat Keamanan Armada",
      description:
        "Sertifikasi berkala dari Balai Pengujian Laik Jalan untuk seluruh armada towing.",
      image: "/images/legalitas/sertifikat-armada.jpg",
      validUntil: "Berlaku hingga: 2026",
    },
    {
      id: 6,
      title: "Tanda Daftar Perusahaan (TDP)",
      description:
        "Pendaftaran resmi di Kementerian Hukum dan HAM Republik Indonesia.",
      image: "/images/legalitas/tdp.jpg",
      validUntil: "Berlaku seumur hidup",
    },
  ];

  const waLink =
    "https://api.whatsapp.com/send/?phone=6289630495291&text&type=phone_number&app_absent=0";

  return (
    <div
      className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <BackgroundBlob />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <MotionWrapper delay={0}>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-6 shadow-sm border border-blue-200/50">
              <ShieldCheck className="w-4 h-4" />
              LEGALITAS KAMI
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-5 tracking-tight">
              Legalitas
            </h1>
            <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Kami telah terdaftar secara resmi dan memenuhi seluruh
              persyaratan hukum di Indonesia. Berikut dokumen legalitas yang
              dapat diverifikasi secara publik.
            </p>
          </div>
        </MotionWrapper>

        {/* Daftar Dokumen */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {legalDocuments.map((doc, index) => (
            <MotionWrapper key={doc.id} delay={100 + index * 60}>
              <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
                {/* Gambar Dokumen */}
                <div className="h-48 bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center p-6 border-b border-gray-100">
                  <img
                    src={doc.image}
                    alt={doc.title}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/300x200?text=Dokumen+Legalitas";
                    }}
                  />
                </div>

                {/* Konten */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {doc.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {doc.description}
                  </p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <p className="text-sm font-medium text-green-600">
                      {doc.validUntil}
                    </p>
                  </div>

                  <button
                    onClick={() => alert("Fitur unduh belum aktif.")}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg text-sm font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all shadow-md hover:shadow-lg"
                  >
                    Lihat / Unduh Dokumen
                  </button>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>

        {/* Info Tambahan */}
        <MotionWrapper delay={500}>
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl shadow-xl p-12 text-center text-white">
            <div className="max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Butuh Verifikasi Resmi?
              </h3>
              <p className="text-blue-50 text-lg mb-8 leading-relaxed">
                Anda dapat menghubungi kami langsung untuk verifikasi dokumen
                legalitas atau mengajukan permohonan kerja sama resmi.
              </p>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                💬 Hubungi Tim Legal
              </a>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </div>
  );
}

export default LegalitasContent;
