// src/components/QuickBooking.jsx
import React, { useState, useEffect } from 'react';

function QuickBooking() {
  const [formData, setFormData] = useState({
    daerah_asal: '',
    daerah_tujuan: '',
    jenis_kendaraan: '',
    jenis_pengiriman: '',
    asuransi: '',
    harga_kendaraan: '',
    harga_final: 0,
    found: null // null = belum cek, true = ditemukan, false = tidak ditemukan
  });

  // 📌 DAFTAR OPSI - GANTI DENGAN API JIKA INGIN DINAMIS
  // Contoh: fetch('/api/daerah') untuk daerahList
  const daerahList = [
    'Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Makassar', 'Semarang',
    'Yogyakarta', 'Bali', 'Palembang', 'Balikpapan', 'Manado', 'Pontianak'
  ];

  const kendaraanOptions = [
    { id: 'mobil_kecil', label: 'Mobil Kecil (Avanza, Xenia, dll)', basePrice: 500000 },
    { id: 'truk_engkel', label: 'Truk / Engkel R4 & R6', basePrice: 700000 },
    { id: 'alat_mini', label: 'ALAT MINI', basePrice: 800000 },
  ];

  const pengirimanOptions = [
    { id: 'single_towing', label: 'Single Towing', multiplier: 1.0 },
    { id: 'carcarrier', label: 'Car Carrier Towing', multiplier: 1.3 },
  ];

  const asuransiOptions = [
    { id: 'dengan', label: 'Dengan Asuransi' },
    { id: 'tanpa', label: 'Tanpa Asuransi' },
  ];

  // 🔢 HITUNG HARGA SECARA SIMULASI
  // ❗ JIKA INGIN HARGA REAL-TIME DARI BACKEND, GANTI DENGAN API CALL
  const calculateHargaFinal = () => {
    if (!formData.daerah_asal || !formData.daerah_tujuan || !formData.jenis_kendaraan || !formData.jenis_pengiriman) {
      return 0;
    }

    const kendaraan = kendaraanOptions.find(k => k.id === formData.jenis_kendaraan);
    const pengiriman = pengirimanOptions.find(p => p.id === formData.jenis_pengiriman);

    let harga = kendaraan.basePrice * pengiriman.multiplier;

    if (formData.asuransi === 'dengan' && formData.harga_kendaraan) {
      const asuransiFee = parseInt(formData.harga_kendaraan) * 0.05;
      harga += asuransiFee;
    }

    return Math.round(harga);
  };

  // 🔁 UPDATE HARGA SAAT DATA BERUBAH
  useEffect(() => {
    const harga = calculateHargaFinal();
    setFormData(prev => ({ ...prev, harga_final: harga }));
  }, [
    formData.daerah_asal,
    formData.daerah_tujuan,
    formData.jenis_kendaraan,
    formData.jenis_pengiriman,
    formData.asuransi,
    formData.harga_kendaraan
  ]);

  // 🔍 FUNGSI "CEK HARGA"
  const handleCekHarga = async () => {
    // 🚀 OPSI 1: GUNAKAN LOGIKA LOKAL (SEPERTI SEKARANG)
    // if (formData.daerah_asal === formData.daerah_tujuan) {
    //   setFormData(prev => ({ ...prev, found: false }));
    // } else {
    //   setFormData(prev => ({ ...prev, found: true }));
    // }

    // 🌐 OPSI 2: GANTI DENGAN API UNTUK CEK HARGA REAL-TIME
    // try {
    //   const response = await fetch('/api/cek-harga', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //       daerah_asal: formData.daerah_asal,
    //       daerah_tujuan: formData.daerah_tujuan,
    //       jenis_kendaraan: formData.jenis_kendaraan,
    //       jenis_pengiriman: formData.jenis_pengiriman,
    //       asuransi: formData.asuransi,
    //       harga_kendaraan: formData.harga_kendaraan
    //     })
    //   });
    //   const result = await response.json();
    //   if (response.ok && result.success) {
    //     setFormData(prev => ({
    //       ...prev,
    //       harga_final: result.harga,
    //       found: true
    //     }));
    //   } else {
    //     setFormData(prev => ({ ...prev, found: false }));
    //   }
    // } catch (error) {
    //   console.error('Error cek harga:', error);
    //   alert('Gagal menghubungi server. Coba lagi nanti.');
    // }

    // 👇 UNTUK SEKARANG, GUNAKAN LOGIKA SIMULASI (hapus komentar di bawah jika pakai ini)
    if (formData.daerah_asal && formData.daerah_tujuan && formData.daerah_asal !== formData.daerah_tujuan) {
      setFormData(prev => ({ ...prev, found: true }));
    } else {
      setFormData(prev => ({ ...prev, found: false }));
    }
  };

  const handleChange = (input) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [input]: value });
  };

  // 📤 FUNGSI "BUAT PESANAN" — SIMPAN DATA SEMENTARA, LALU ARAHKAN KE HALAMAN PEMESANAN
  const handleBuatPesanan = () => {
    // ✅ SIMPAN DATA KE LOCAL STORAGE AGAR BISA DIAMBIL DI HALAMAN PEMESANAN
    // Format data SAMA dengan yang digunakan di PemesananContent.jsx
    localStorage.setItem('quickBookingData', JSON.stringify(formData));

    // 🔗 ARAHKAN KE HALAMAN PEMESANAN
    // Pastikan Anda sudah buat route /pemesanan di App.jsx
    window.location.href = '/pemesanan';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-7xl mx-auto mt-8">
      <h3 className="text-sm font-medium text-gray-600 mb-4">
        Lihat estimasi harga pengiriman yang tersedia sesuai tujuan anda disini:
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Daerah Asal */}
        <select
          value={formData.daerah_asal}
          onChange={handleChange('daerah_asal')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          <option value="">Pilih daerah asal...</option>
          {daerahList.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        {/* Daerah Tujuan */}
        <select
          value={formData.daerah_tujuan}
          onChange={handleChange('daerah_tujuan')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          <option value="">Pilih daerah tujuan...</option>
          {daerahList.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        {/* Jenis Kendaraan */}
        <select
          value={formData.jenis_kendaraan}
          onChange={handleChange('jenis_kendaraan')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          <option value="">Pilih jenis kendaraan...</option>
          {kendaraanOptions.map(k => (
            <option key={k.id} value={k.id}>{k.label}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Jenis Pengiriman */}
        <select
          value={formData.jenis_pengiriman}
          onChange={handleChange('jenis_pengiriman')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          <option value="">Pilih jenis pengiriman...</option>
          {pengirimanOptions.map(p => (
            <option key={p.id} value={p.id}>{p.label}</option>
          ))}
        </select>

        {/* Asuransi */}
        <select
          value={formData.asuransi}
          onChange={handleChange('asuransi')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          <option value="">Pilih asuransi...</option>
          {asuransiOptions.map(a => (
            <option key={a.id} value={a.id}>{a.label}</option>
          ))}
        </select>

        {/* Harga Kendaraan (jika asuransi == 'dengan') */}
        <input
          type="number"
          placeholder="Harga Kendaraan"
          value={formData.harga_kendaraan}
          onChange={handleChange('harga_kendaraan')}
          disabled={formData.asuransi !== 'dengan'}
          className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 ${
            formData.asuransi !== 'dengan' ? 'bg-gray-100 cursor-not-allowed' : ''
          }`}
        />
      </div>

      <button
        onClick={handleCekHarga}
        disabled={!formData.daerah_asal || !formData.daerah_tujuan || !formData.jenis_kendaraan || !formData.jenis_pengiriman}
        className={`w-full md:w-auto px-6 py-3 rounded-lg font-medium text-white ${
          !formData.daerah_asal || !formData.daerah_tujuan || !formData.jenis_kendaraan || !formData.jenis_pengiriman
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-green-600 hover:bg-green-700'
        } transition mb-6`}
      >
        Cek Harga
      </button>

      {/* 📌 HASIL PENGECEKAN */}
      {formData.found === true && (
        <div className="border-t pt-6">
          <div className="text-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Rp. {formData.harga_final.toLocaleString()}</h2>
            <p className="text-gray-600 mt-1">Estimasi biaya untuk pengiriman ini</p>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={handleBuatPesanan}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Buat Pesanan
            </button>
          </div>
        </div>
      )}

      {formData.found === false && (
        <div className="border-t pt-6 text-center">
          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl">!</span>
          </div>
          <p className="font-medium text-gray-800 mb-2">Pemesanan Tidak Ditemukan</p>
          <p className="text-sm text-gray-600 mb-4">
            Rute pengiriman yang anda inginkan belum tersedia atau belum dapat kami lakukan.
          </p>
          <p className="text-sm text-gray-600">
            Jika ini adalah keadaan darurat, hubungi kami{' '}
            <a href="/kontak" className="text-orange-500 underline">disini</a>{' '}
            untuk informasi lebih lengkap mengenai tujuan anda.
          </p>
        </div>
      )}
    </div>
  );
}

export default QuickBooking;