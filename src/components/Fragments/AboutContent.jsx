// src/components/Fragments/TentangkamiContent.jsx
import React from "react";
// Jika pakai React Router, aktifkan ini lalu ganti <a> dengan <Link> di tombol "Lihat Legalitas Kami"
// import { Link } from "react-router-dom";

function TentangkamiContent() {
  const waLink =
    "https://api.whatsapp.com/send/?phone=6289630495291&text&type=phone_number&app_absent=0";

  return (
    <div
      id="tentangkami"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-slate-800 py-12 px-6 scroll-mt-20"
    >
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 mb-16">
        {/* Gambar Perusahaan */}
        <div
  className="
    md:w-1/2 w-full
    flex justify-center         /* selalu di tengah kolom */
    md:mt-8                     /* sedikit geser dari teks, tapi tidak nempel kanan */
  "
>
  <img
    src="/images/logo_bcb.png"
    alt="Tim BCB Towing sedang melayani pelanggan"
    className="
      w-full h-auto object-contain
      max-w-[180px] sm:max-w-[350] md:max-w-[260px] lg:max-w-[350px]
      rounded-xl shadow-lg border border-white/10 bg-white/5
    "
    onError={(e) => {
      e.target.onerror = null;
      e.target.src =
        'https://placehold.co/300x180/0ea5e9/ffffff?text=BCB+Towing';
    }}
  />
</div>


        {/* Teks Profil Perusahaan */}
        <div className="md:w-1/2 w-full space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-sky-100 leading-tight">
            Tentang <span className="text-sky-300">BCB Towing</span>
          </h1>
          <p className="text-lg text-slate-100/85 leading-relaxed">
            Sejak tahun 2010, BCB Towing telah menjadi mitra terpercaya bagi
            ribuan pengguna kendaraan di seluruh Indonesia. Dengan armada
            modern, tim profesional, dan layanan 24 jam, siap membantu kapan pun
            kendaraan mengalami masalah di jalan.
          </p>
          <p className="text-lg text-slate-100/85 leading-relaxed">
            Layanan darurat bukan hanya soal cepat, tapi juga kepedulian. Setiap
            panggilan Anda adalah prioritas utama.
          </p>

          <div className="flex flex-wrap gap-4 mt-6">
            {/* Lihat Legalitas Kami: arahkan ke page legalitas */}
            {/* Jika pakai react-router-dom, gunakan <Link to="/legalitas" ...> */}
            <a
              href="/legalitas"
              className="px-6 py-3 rounded-full font-medium text-sm
                         bg-sky-500 hover:bg-sky-600 text-white
                         shadow-md shadow-sky-900/40 transition"
            >
              Lihat Legalitas Kami
            </a>

            {/* Hubungi Kami ke WhatsApp */}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-medium text-sm
                         border border-sky-300 text-sky-100 hover:bg-slate-900/40
                         backdrop-blur bg-white/10 transition"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>

      {/* Visi & Misi */}
      <div className="max-w-7xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center text-sky-100 mb-8">
          Visi & Misi
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Visi */}
          <div className="bg-white/10 p-6 rounded-xl border border-white/10 backdrop-blur">
            <h3 className="text-xl font-bold text-sky-100 mb-4">Visi</h3>
            <p className="text-slate-100/85 leading-relaxed">
              Menjadi penyedia jasa derek kendaraan tercepat, terbaik, dan paling
              terpercaya di seluruh Indonesia.
            </p>
          </div>

          {/* Misi */}
          <div className="bg-white/10 p-6 rounded-xl border border-white/10 backdrop-blur">
            <h3 className="text-xl font-bold text-sky-100 mb-4">Misi</h3>
            <ul className="text-slate-100/85 leading-relaxed space-y-2">
              <li>✅ Memberikan layanan 24 jam tanpa henti.</li>
              <li>✅ Menyediakan armada modern dan terawat.</li>
              <li>✅ Melatih tim teknis yang profesional dan ramah.</li>
              <li>✅ Menjamin keamanan dan kenyamanan pelanggan.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Nilai Perusahaan */}
      <div className="max-w-7xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center text-sky-100 mb-8">
          Nilai Kami
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "⏱️", title: "Cepat", desc: "Respon dalam 15 menit setelah panggilan." },
            { icon: "🤝", title: "Profesional", desc: "Tim berpengalaman dan bersertifikat." },
            { icon: "💰", title: "Terjangkau", desc: "Harga transparan, tanpa biaya tersembunyi." },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/10 p-6 rounded-xl shadow-md text-center hover:shadow-lg
                         border border-white/10 backdrop-blur transition"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-sky-100 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-100/85">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Statistik Singkat */}
      <div className="max-w-7xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center text-sky-100 mb-8">
          Kami Telah Melayani
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "10.000+", label: "Pelanggan Puas" },
            { number: "24/7", label: "Layanan Nonstop" },
            { number: "50+", label: "Kota Pelayanan" },
            { number: "99%", label: "Keberhasilan Penyelesaian" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/10 p-6 rounded-xl border border-white/10 backdrop-blur"
            >
              <div className="text-3xl font-bold text-sky-300 mb-2">
                {stat.number}
              </div>
              <div className="text-slate-100/85">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-7xl mx-auto text-center py-12
                      bg-gradient-to-r from-sky-900/40 via-slate-900/40 to-sky-800/40
                      rounded-xl border border-white/10 backdrop-blur">
        <h2 className="text-3xl font-bold text-sky-100 mb-4">
          Siap untuk Mendapatkan Layanan Terbaik?
        </h2>
        <p className="text-lg text-slate-100/85 mb-8">
          Hubungi kami sekarang dan rasakan perbedaan layanan profesional dari BCB Towing.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {/* Telpon Sekarang -> WhatsApp */}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-full font-medium text-sm
                       bg-emerald-500 hover:bg-emerald-600 text-white
                       shadow-md shadow-emerald-900/40 transition"
          >
            Telepon Sekarang
          </a>

          {/* Kirim Pesan -> WhatsApp */}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-full font-medium text-sm
                       border border-sky-300 text-sky-100 hover:bg-slate-900/40
                       backdrop-blur bg-white/10 transition"
          >
            Kirim Pesan
          </a>
        </div>
      </div>
    </div>
  );
}

export default TentangkamiContent;
