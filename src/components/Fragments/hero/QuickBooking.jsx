import React, { useState, useEffect } from 'react';
import { MapPin, Package, Shield, DollarSign, CheckCircle, AlertCircle, Truck } from 'lucide-react';

// Motion Wrapper Component
const MotionWrapper = ({ children, delay = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      } ${className}`}
    >
      {children}
    </div>
  );
};

function QuickBooking() {
  const [formData, setFormData] = useState({
    daerah_asal: '',
    daerah_tujuan: '',
    jenis_kendaraan: '',
    jenis_pengiriman: '',
    asuransi: '',
    harga_kendaraan: '',
    harga_final: 0,
    found: null
  });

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

  const handleCekHarga = async () => {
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

  const handleBuatPesanan = () => {
    window.storage.set('quickBookingData', JSON.stringify(formData));
    window.location.href = '/pemesanan';
  };

  return (
    <div className="relative min-h-screen py-16 px-4 overflow-hidden">
      {/* Decorative Background Blobs - Same as Gallery */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-6000"></div>
      
      {/* Gradient Overlay - Same as Gallery */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-slate-50/80 to-purple-50/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <MotionWrapper delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Truck className="w-4 h-4" />
              QUICK BOOKING
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Cek <span className="text-blue-600">Estimasi Harga</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Lihat estimasi harga pengiriman yang tersedia sesuai tujuan Anda
            </p>
          </div>
        </MotionWrapper>

        {/* Form Card */}
        <MotionWrapper delay={200}>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-white/50 max-w-5xl mx-auto">
            {/* Form Grid - Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Daerah Asal */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Daerah Asal
                </label>
                <select
                  value={formData.daerah_asal}
                  onChange={handleChange('daerah_asal')}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih daerah asal...</option>
                  {daerahList.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Daerah Tujuan */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Daerah Tujuan
                </label>
                <select
                  value={formData.daerah_tujuan}
                  onChange={handleChange('daerah_tujuan')}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih daerah tujuan...</option>
                  {daerahList.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Jenis Kendaraan */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Package className="w-4 h-4 text-blue-600" />
                  Jenis Kendaraan
                </label>
                <select
                  value={formData.jenis_kendaraan}
                  onChange={handleChange('jenis_kendaraan')}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih jenis kendaraan...</option>
                  {kendaraanOptions.map(k => (
                    <option key={k.id} value={k.id}>{k.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Form Grid - Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Jenis Pengiriman */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Truck className="w-4 h-4 text-blue-600" />
                  Jenis Pengiriman
                </label>
                <select
                  value={formData.jenis_pengiriman}
                  onChange={handleChange('jenis_pengiriman')}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih jenis pengiriman...</option>
                  {pengirimanOptions.map(p => (
                    <option key={p.id} value={p.id}>{p.label}</option>
                  ))}
                </select>
              </div>

              {/* Asuransi */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Shield className="w-4 h-4 text-blue-600" />
                  Asuransi
                </label>
                <select
                  value={formData.asuransi}
                  onChange={handleChange('asuransi')}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih asuransi...</option>
                  {asuransiOptions.map(a => (
                    <option key={a.id} value={a.id}>{a.label}</option>
                  ))}
                </select>
              </div>

              {/* Harga Kendaraan */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                  Harga Kendaraan
                </label>
                <input
                  type="number"
                  placeholder="Masukkan harga kendaraan"
                  value={formData.harga_kendaraan}
                  onChange={handleChange('harga_kendaraan')}
                  disabled={formData.asuransi !== 'dengan'}
                  className={`w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    formData.asuransi !== 'dengan' ? 'bg-gray-100 cursor-not-allowed text-gray-400' : 'bg-white'
                  }`}
                />
              </div>
            </div>

            {/* Button */}
            <button
              onClick={handleCekHarga}
              disabled={!formData.daerah_asal || !formData.daerah_tujuan || !formData.jenis_kendaraan || !formData.jenis_pengiriman}
              className={`w-full py-4 rounded-xl font-semibold text-white transition-all transform ${
                !formData.daerah_asal || !formData.daerah_tujuan || !formData.jenis_kendaraan || !formData.jenis_pengiriman
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 hover:scale-105 shadow-lg hover:shadow-xl'
              }`}
            >
              Cek Harga Sekarang
            </button>
          </div>
        </MotionWrapper>

        {/* Result Section - Success */}
        {formData.found === true && (
          <MotionWrapper delay={400}>
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-white/50 max-w-5xl mx-auto mt-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  Rp {formData.harga_final.toLocaleString('id-ID')}
                </h3>
                <p className="text-gray-600">Estimasi biaya untuk pengiriman ini</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleBuatPesanan}
                  className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Buat Pesanan
                </button>
                <button
                  onClick={() => setFormData(prev => ({ ...prev, found: null }))}
                  className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all transform hover:scale-105"
                >
                  Cek Rute Lain
                </button>
              </div>
            </div>
          </MotionWrapper>
        )}

        {/* Result Section - Not Found */}
        {formData.found === false && (
          <MotionWrapper delay={400}>
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-white/50 max-w-5xl mx-auto mt-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-full mb-4">
                  <AlertCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Pemesanan Tidak Ditemukan
                </h3>
                <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
                  Rute pengiriman yang Anda inginkan belum tersedia atau belum dapat kami lakukan.
                </p>
                <p className="text-gray-600 mb-6">
                  Jika ini adalah keadaan darurat, hubungi kami{' '}
                  <a href="/kontak" className="text-blue-600 font-semibold hover:underline">
                    disini
                  </a>{' '}
                  untuk informasi lebih lengkap.
                </p>
                <button
                  onClick={() => setFormData(prev => ({ ...prev, found: null }))}
                  className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Coba Rute Lain
                </button>
              </div>
            </div>
          </MotionWrapper>
        )}

        {/* Info Cards */}
        <MotionWrapper delay={600}>
          <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                title: 'Aman & Terpercaya',
                desc: 'Kendaraan Anda dijamin aman selama perjalanan',
              },
              {
                icon: Truck,
                title: 'Armada Modern',
                desc: 'Menggunakan armada towing terbaru dan terawat',
              },
              {
                icon: CheckCircle,
                title: 'Harga Transparan',
                desc: 'Tidak ada biaya tersembunyi, semuanya jelas',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-white/50"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animation-delay-6000 {
          animation-delay: 6s;
        }
      `}</style>
    </div>
  );
}

export default QuickBooking;