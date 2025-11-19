// src/components/Bengkel/BengkelContent.jsx
import React, { useState, useEffect } from "react";
import BackgroundBlob from "../Elements/Background/BackgroundBlob";
import { Wrench } from "lucide-react";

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

function BengkelContent() {
  const [selectedBengkel, setSelectedBengkel] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4);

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

  const bengkelList = [
    {
      id: 1,
      title: "GMI AUTO BODY & REPAIR",
      description:
        "Bengkel GMI AUTO BODY & REPAIR adalah salah satu Bengkel Body Repair yang ada di Bandar Lampung. Sejak awal didirikan Bengkel GMI AUTO BODY & REPAIR kami terus meningkatkan fasilitas dan pelayanan demi tercapainya kepusan customer. Sebagai Bengkel yang melayani jasa Body Repair kami memiliki petugas yang menguasai teknik & skill di bidangnya masing – masing, Dalam hal ini, kami memliki komitmen yang tinggi demi tercapainya kepuasan pelanggan. Menggunakan cat oven sehingga hasil cat merata dan kering dengan maksimal sehingga kami memberikan garansi hasil cat yang maksimal dan anti belang. Dengan tenaga ahli di setiap proses selama pengecatan dan fasilitas yang baik kami memberikan garansi selama 6 bulan.",
      image: "/images/1content.jpg",
      buttonLabel: "Selengkapnya",
      openHours: "Senin – Sabtu 08.00 – 17.00, Minggu tutup",
      phone: "+62 819-862-222",
      address:
        "Jl. Terusan Murai No.222, Korpri Raya, Sukarame, Bandar Lampung",
      mapsUrl: "https://maps.app.goo.gl/srPbPLtrdAQdJK5z5",
    },
    {
      id: 2,
      title: "STAR AUTO",
      description:
        "Star Auto Lampung melayani perawatan perbaikan berbagai jenis mobil, servis berkala, tune up, ganti oli, carbon clean, diesel purging, servis kaki-kaki, servis rem, servis power steering, scanner, serta servis power window.",
      image: "/images/2content.jpg",
      buttonLabel: "Selengkapnya",
      openHours: "Senin – Sabtu 08.30 – 17.00, Minggu tutup",
      phone: "0721-263959",
      address:
        "Jl. Mr. Gele Harun No.10, Rw. Laut, Engal, Kota Bandar Lampung, Lampung 35213",
      mapsUrl: "https://maps.app.goo.gl/xDsk9YAFC2HQzeNM9",
    },
    {
      id: 3,
      title: "Dealer Mercy Mercedes Benz",
      description:
        "Dealer resmi Mercedes-Benz untuk pembelian mobil baru sekaligus bengkel resmi. Menyediakan perawatan berkala, perbaikan, dan sparepart original dengan standar pabrikan.",
      image: "/images/3content.jpg",
      buttonLabel: "Selengkapnya",
      openHours: "Senin – Sabtu 08.00 – 17.00, Minggu tutup",
      phone: "081383888682",
      address:
        "Jl. Raya Natar No.145, Pemanggilan, Kec. Natar, Kabupaten Lampung Selatan, Lampung 35362",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Mercedes+Benz+Lampung",
    },
    {
      id: 4,
      title: "Dealer Mitsubishi Budi Berlian",
      description:
        "Dealer resmi Mitsubishi dengan layanan penjualan unit baru, service berkala, klaim garansi, dan penyediaan sparepart asli. Fasilitas perbaikan dan perawatan kendaraan Mitsubishi Motors yang selalu siap siaga 24 jam dengan mekanik yang handal & berpengalaman. Fasilitas untuk melakukan perjanjian servis kendaraan di dealer resmi Mitsubishi Motors untuk pelanggan demi kenyamanan waktu servis, jenis pekerjaan & suku cadang.",
      image: "/images/4content.jpg",
      buttonLabel: "Selengkapnya",
      openHours:
        "Senin – Jumat 08.00 – 16.00 & Sabtu 08.00 – 14.00, Minggu tutup",
      phone: "081274296900",
      address:
        "Jl. H. Mena No.km 15, Natar, Kec. Natar, Kabupaten Lampung Selatan, Lampung 35362",
      mapsUrl: "https://maps.app.goo.gl/4W7VK8aGCMGeYGaL7",
    },
    {
      id: 5,
      title: "Dealer Tata Motor Bandar Jaya Jual Mobil Serta Service",
      description:
        "Dealer resmi Tata Motors dengan layanan penjualan kendaraan niaga, servis berkala, dan penyediaan suku cadang untuk armada bisnis dan operasional.",
      image: "/images/5content.jpg",
      buttonLabel: "Selengkapnya",
      openHours:
        "Senin – Jumat 08.35 – 16.30 & Sabtu 08.35 – 14.00, Minggu tutup",
      phone: "085268768676",
      address:
        "Jl. H. Mena Jalan Raya, Hajimena, Kec. Natar, Kabupaten Lampung Selatan, Lampung 35362",
      mapsUrl: "https://maps.app.goo.gl/XJcysGafTvC4YqAt6",
    },
    {
      id: 6,
      title: "Dokter Mobil Lampung – Servis & Perawatan Mobil Lengkap",
      description:
        "Dokter Mobil Lampung dikenal sebagai salah satu bengkel spesialis perawatan mobil modern dengan layanan tune up, ganti oli, service AC, radiator, rem, dan berbagai paket perawatan. Service di Dokter Mobil, Pasti Beres!",
      image: "/images/6content.jpg",
      buttonLabel: "Selengkapnya",
      openHours: "Senin – Sabtu 09.00 – 21.00, Minggu 10.00 – 21.00",
      phone: "0878 3169 8245",
      address: "Jl. Teuku Umar No.64a, Bandar Lampung 35132",
      mapsUrl: "https://maps.app.goo.gl/BWa3AcgEyod9qiHj7",
    },
  ];

  const handleOpenModal = (item) => {
    setSelectedBengkel(item);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setSelectedBengkel(null);
    document.body.style.overflow = "unset";
  };

  const handleShowMore = () => {
    setVisibleCount(bengkelList.length);
  };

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
              <Wrench className="w-4 h-4" />
              REKOMENDASI BENGKEL
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-5 tracking-tight">
              Bengkel Mobil di{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Bandar Lampung
              </span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Pilihan bengkel dan dealer mobil dengan layanan servis, body
              repair, dan perawatan berkala terbaik di Bandar Lampung
            </p>
          </div>
        </MotionWrapper>

        {/* List Bengkel */}
        <div className="space-y-6 mb-12">
          {bengkelList.slice(0, visibleCount).map((item, index) => (
            <MotionWrapper key={item.id} delay={100 + index * 60}>
              <div className="flex flex-col md:flex-row items-start gap-6 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                {/* Kolom Kiri */}
                <div className="md:w-2/3 space-y-3">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                  <button
                    onClick={() => handleOpenModal(item)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-md hover:shadow-lg transition-all"
                  >
                    {item.buttonLabel}
                    <span className="text-xs">→</span>
                  </button>
                </div>

                {/* Kolom Kanan: Gambar */}
                <div className="md:w-1/3 flex justify-center md:justify-end">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border border-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full max-w-[160px] h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>

        {/* Tombol Lebih Banyak */}
        {visibleCount < bengkelList.length && (
          <MotionWrapper delay={500}>
            <div className="flex justify-center">
              <button
                onClick={handleShowMore}
                className="px-8 py-3 text-sm rounded-lg font-semibold bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50 shadow-md hover:shadow-lg transition-all"
              >
                Tampilkan Lebih Banyak
              </button>
            </div>
          </MotionWrapper>
        )}
      </div>

      {/* MODAL DETAIL BENGKEL */}
      {selectedBengkel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 sticky top-0 bg-white z-10 rounded-t-2xl">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                {selectedBengkel.title}
              </h2>
              <button
                onClick={handleCloseModal}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 text-2xl transition-all"
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="flex justify-center">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-gray-100">
                  <img
                    src={selectedBengkel.image}
                    alt={selectedBengkel.title}
                    className="w-full max-w-[280px] h-auto object-contain"
                  />
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                {selectedBengkel.description}
              </p>

              <div className="mt-6 space-y-3 text-sm text-gray-700">
                <div className="flex items-start gap-3">
                  <span className="font-semibold min-w-[140px]">
                    Jam Operasional:
                  </span>
                  <span>{selectedBengkel.openHours}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-semibold min-w-[140px]">Alamat:</span>
                  <span>{selectedBengkel.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-semibold min-w-[140px]">Kontak:</span>
                  <span>{selectedBengkel.phone}</span>
                </div>
              </div>

              {/* Tombol ke Google Maps */}
              {selectedBengkel.mapsUrl && (
                <div className="pt-4">
                  <a
                    href={selectedBengkel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-emerald-500 hover:bg-emerald-600 text-white shadow-md hover:shadow-lg transition-all"
                  >
                    Buka di Google Maps
                    <span className="text-base">📍</span>
                  </a>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end bg-gray-50 rounded-b-2xl">
              <button
                onClick={handleCloseModal}
                className="px-6 py-2.5 text-sm rounded-lg font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-md hover:shadow-lg transition-all"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BengkelContent;
