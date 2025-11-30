// src/components/Bengkel/BengkelContent.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BackgroundBlob from "../Elements/Background/BackgroundBlob";

function BengkelContent() {
  const [selectedBengkel, setSelectedBengkel] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4);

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
  };

  const handleCloseModal = () => {
    setSelectedBengkel(null);
  };

  const handleShowMore = () => {
    setVisibleCount(bengkelList.length);
  };

  // Variasi animasi untuk modal backdrop
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  // Variasi animasi untuk modal content
  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: -50
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 400
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.3
      }
    }
  };

  // Container variants untuk staggered animation pada list
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Item variants untuk setiap card bengkel
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 py-24 overflow-hidden">
      <BackgroundBlob />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Judul Halaman dengan animasi fade-in */}
        <motion.div
          className="mb-10 text-center text-slate-900"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Rekomendasi Bengkel Mobil di Bandar Lampung
          </h1>
          <p className="mt-3 text-slate-700 text-sm md:text-base max-w-2xl mx-auto">
            Pilihan bengkel dan dealer mobil dengan layanan servis, body repair,
            dan perawatan berkala yang bisa kamu pertimbangkan di Bandar Lampung.
          </p>
        </motion.div>

        {/* List Bengkel dengan stagger animation */}
        <motion.div
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {bengkelList.slice(0, visibleCount).map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                layout
                className="
                  flex flex-col md:flex-row items-start gap-6
                  p-6 rounded-2xl
                  bg-white/90 border border-gray-200
                  shadow-lg
                  backdrop-blur-md
                  hover:bg-white hover:shadow-xl
                  transition
                "
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                {/* Kolom Kiri */}
                <div className="md:w-2/3 space-y-3">
                  <h3 className="text-xl md:text-2xl font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-slate-700 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                  <motion.button
                    onClick={() => handleOpenModal(item)}
                    className="
                      inline-flex items-center gap-2
                      px-4 py-2 rounded-full text-sm font-medium
                      bg-blue-600 hover:bg-blue-700
                      text-white shadow-md
                      transition
                    "
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.buttonLabel}
                    <span className="text-xs">➜</span>
                  </motion.button>
                </div>

                {/* Kolom Kanan: Gambar */}
                <motion.div
                  className="md:w-1/3 flex justify-center md:justify-end"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  <div className="bg-blue-50 rounded-2xl p-4 border border-gray-200">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full max-w-[160px] h-auto object-contain drop-shadow-md"
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Tombol Lebih Banyak dengan animasi */}
        {visibleCount < bengkelList.length && (
          <motion.div
            className="mt-10 flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              onClick={handleShowMore}
              className="
                px-6 py-2 text-sm rounded-full font-medium
                bg-white text-blue-600
                border border-blue-600
                hover:bg-blue-50
                shadow-md
                transition
              "
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Lebih Banyak
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* MODAL DETAIL BENGKEL dengan AnimatePresence */}
      <AnimatePresence>
        {selectedBengkel && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={handleCloseModal}
          >
            <motion.div
              className="
                bg-white
                border border-gray-200
                rounded-2xl shadow-2xl
                max-w-2xl w-full mx-4
                max-h-[80vh] overflow-y-auto
                text-slate-900
              "
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 bg-gray-50 sticky top-0 z-10">
                <h2 className="text-lg md:text-xl font-semibold">
                  {selectedBengkel.title}
                </h2>
                <motion.button
                  onClick={handleCloseModal}
                  className="
                    w-8 h-8 flex items-center justify-center
                    rounded-full
                    bg-gray-200 hover:bg-gray-300
                    text-slate-900 text-xl
                    transition
                  "
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ×
                </motion.button>
              </div>

              {/* Body */}
              <div className="p-5 space-y-4">
                <motion.div
                  className="flex justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="bg-blue-50 rounded-2xl p-4 border border-gray-200">
                    <img
                      src={selectedBengkel.image}
                      alt={selectedBengkel.title}
                      className="w-full max-w-[260px] h-auto object-contain drop-shadow-lg"
                    />
                  </div>
                </motion.div>

                <motion.p
                  className="text-slate-700 leading-relaxed text-sm md:text-base"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {selectedBengkel.description}
                </motion.p>

                <motion.div
                  className="mt-4 space-y-2 text-sm text-slate-700"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <p>
                    <span className="font-semibold">Jam Operasional:</span>{" "}
                    {selectedBengkel.openHours}
                  </p>
                  <p>
                    <span className="font-semibold">Alamat:</span>{" "}
                    {selectedBengkel.address}
                  </p>
                  <p>
                    <span className="font-semibold">Kontak:</span>{" "}
                    {selectedBengkel.phone}
                  </p>
                </motion.div>

                {/* Tombol ke Google Maps */}
                {selectedBengkel.mapsUrl && (
                  <motion.div
                    className="mt-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <motion.a
                      href={selectedBengkel.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex items-center gap-2
                        px-4 py-2 rounded-full text-sm font-medium
                        bg-emerald-500 hover:bg-emerald-600
                        text-white shadow-md
                        transition
                      "
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Buka di Google Maps
                      <span className="text-xs">📍</span>
                    </motion.a>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <div className="px-5 py-4 border-t border-gray-200 bg-gray-50 flex justify-end">
                <motion.button
                  onClick={handleCloseModal}
                  className="
                    px-4 py-2 text-sm rounded-full font-medium
                    bg-blue-600 hover:bg-blue-700
                    text-white shadow-md
                    transition
                  "
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Tutup
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default BengkelContent;
