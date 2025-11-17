// src/components/Bengkel/BengkelContent.jsx
import React, { useState } from "react";

function BengkelContent() {
  const [selectedBengkel, setSelectedBengkel] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4); // awalnya tampil 4 bengkel

  // Data bengkel (6 bengkel total)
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
      openHours:
        "Senin – Sabtu 09.00 – 21.00, Minggu 10.00 – 21.00",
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
    setVisibleCount(bengkelList.length); // tampilkan semua (1–6)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-slate-800 py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Judul Halaman */}
        <div className="mb-10 text-center text-white">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Rekomendasi Bengkel Mobil di Bandar Lampung
          </h1>
          <p className="mt-3 text-sky-100 text-sm md:text-base max-w-2xl mx-auto">
            Pilihan bengkel dan dealer mobil dengan layanan servis, body repair,
            dan perawatan berkala yang bisa kamu pertimbangkan di Bandar Lampung.
          </p>
        </div>

        {/* List Bengkel */}
        <div className="space-y-6">
          {bengkelList.slice(0, visibleCount).map((item) => (
            <div
              key={item.id}
              className="
                flex flex-col md:flex-row items-start gap-6
                p-6 rounded-2xl
                bg-white/10 border border-white/10
                shadow-lg shadow-sky-900/40
                backdrop-blur-md
                hover:bg-white/15 hover:border-sky-400/60
                transition
              "
            >
              {/* Kolom Kiri */}
              <div className="md:w-2/3 space-y-3">
                <h3 className="text-xl md:text-2xl font-semibold text-sky-100">
                  {item.title}
                </h3>
                <p className="text-slate-100/80 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
                <button
                  onClick={() => handleOpenModal(item)}
                  className="
                    inline-flex items-center gap-2
                    px-4 py-2 rounded-full text-sm font-medium
                    bg-sky-500 hover:bg-sky-600
                    text-white shadow-md shadow-sky-900/40
                    transition
                  "
                >
                  {item.buttonLabel}
                  <span className="text-xs">➜</span>
                </button>
              </div>

              {/* Kolom Kanan: Gambar */}
              <div className="md:w-1/3 flex justify-center md:justify-end">
                <div className="bg-slate-900/40 rounded-2xl p-4 border border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full max-w-[160px] h-auto object-contain drop-shadow-md"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tombol Lebih Banyak: hanya muncul kalau belum tampil semua */}
        {visibleCount < bengkelList.length && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={handleShowMore}
              className="
                px-6 py-2 text-sm rounded-full font-medium
                bg-slate-900/60 text-sky-100
                border border-sky-500/60
                hover:bg-slate-900 hover:border-sky-300
                shadow-md shadow-sky-900/40
                transition
              "
            >
              Lebih Banyak
            </button>
          </div>
        )}
      </div>

      {/* MODAL DETAIL BENGKEL */}
      {selectedBengkel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm">
          <div
            className="
              bg-gradient-to-br from-slate-900 via-slate-800 to-sky-900
              border border-sky-500/50
              rounded-2xl shadow-2xl shadow-sky-900/70
              max-w-2xl w-full mx-4
              max-h-[80vh] overflow-y-auto
              text-sky-50
            "
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-sky-500/40 bg-slate-900/60 sticky top-0 z-10">
              <h2 className="text-lg md:text-xl font-semibold">
                {selectedBengkel.title}
              </h2>
              <button
                onClick={handleCloseModal}
                className="
                  w-8 h-8 flex items-center justify-center
                  rounded-full
                  bg-slate-800 hover:bg-sky-600
                  text-sky-100 text-xl
                  transition
                "
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              <div className="flex justify-center">
                <div className="bg-slate-900/60 rounded-2xl p-4 border border-sky-500/40">
                  <img
                    src={selectedBengkel.image}
                    alt={selectedBengkel.title}
                    className="w-full max-w-[260px] h-auto object-contain drop-shadow-lg"
                  />
                </div>
              </div>

              <p className="text-sky-100/90 leading-relaxed text-sm md:text-base">
                {selectedBengkel.description}
              </p>

              <div className="mt-4 space-y-2 text-sm text-sky-100/85">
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
              </div>

              {/* Tombol ke Google Maps */}
              {selectedBengkel.mapsUrl && (
                <div className="mt-4">
                  <a
                    href={selectedBengkel.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex items-center gap-2
                      px-4 py-2 rounded-full text-sm font-medium
                      bg-emerald-500 hover:bg-emerald-600
                      text-white shadow-md shadow-emerald-900/50
                      transition
                    "
                  >
                    Buka di Google Maps
                    <span className="text-xs">📍</span>
                  </a>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-sky-500/40 bg-slate-900/70 flex justify-end">
              <button
                onClick={handleCloseModal}
                className="
                  px-4 py-2 text-sm rounded-full font-medium
                  bg-sky-500 hover:bg-sky-600
                  text-white shadow-md shadow-sky-900/60
                  transition
                "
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
