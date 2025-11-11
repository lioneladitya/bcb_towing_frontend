import React, { useState } from 'react';

function PemesananContent() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    daerah_asal: '',
    daerah_tujuan: '',
    jenis_kendaraan: '',
    jenis_pengiriman: '',
    asuransi: '',
    nama_pemesan: '',
    alamat_pemesan: '',
    telpon_pemesan: '',
    email_pemesan: '',
    catatan: '',
    harga_final: 0,
    harga_kendaraan: ''
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);
  const resetForm = () => {
    setStep(1);
    setFormData({
      daerah_asal: '',
      daerah_tujuan: '',
      jenis_kendaraan: '',
      jenis_pengiriman: '',
      asuransi: '',
      nama_pemesan: '',
      alamat_pemesan: '',
      telpon_pemesan: '',
      email_pemesan: '',
      catatan: '',
      harga_final: 0,
      harga_kendaraan: ''
    });
  };

  const handleChange = (input) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [input]: value });
  };

  const daerahList = [
    'Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Makassar', 'Semarang',
    'Yogyakarta', 'Bali', 'Palembang', 'Balikpapan', 'Manado', 'Pontianak'
  ];
  
  const kendaraanOptions = [
    { id: 'mobil_kecil', label: 'Mobil Kecil (Avanza, Xenia, dll)', icon: '🚗', basePrice: 500000 },
    { id: 'truk_engkel', label: 'Truk / Engkel R4 & R6', icon: '🚚', basePrice: 700000 },
    { id: 'alat_mini', label: 'ALAT MINI', icon: '🚜', basePrice: 800000 },
  ];
  
  const pengirimanOptions = [
    { id: 'single_towing', label: 'Single Towing', icon: '🚛', multiplier: 1.0 },
    { id: 'carcarrier', label: 'Car Carrier Towing', icon: '🚚', multiplier: 1.3 },
  ];
  
  const asuransiOptions = [
    { id: 'dengan', label: 'Dengan Asuransi', icon: '🛡️' },
    { id: 'tanpa', label: 'Tanpa Asuransi', icon: '⚠️' },
  ];
  
  const stepLabels = [
    'Rute Pengiriman',
    'Jenis Kendaraan',
    'Jenis Pengiriman',
    'Asuransi',
    'Ringkasan & Harga',
    'Informasi Pemesan',
    'Konfirmasi'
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

  React.useEffect(() => {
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

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[450px] flex flex-col justify-center transition-all duration-300">
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Pilih Rute Pengiriman</h3>
              <p className="text-gray-500">Tentukan lokasi asal dan tujuan pengiriman kendaraan Anda</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Daerah Asal</label>
                <select
                  value={formData.daerah_asal}
                  onChange={handleChange('daerah_asal')}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
                >
                  <option value="">Pilih daerah asal</option>
                  {daerahList.map((daerah) => (
                    <option key={daerah} value={daerah}>{daerah}</option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Daerah Tujuan</label>
                <select
                  value={formData.daerah_tujuan}
                  onChange={handleChange('daerah_tujuan')}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
                >
                  <option value="">Pilih daerah tujuan</option>
                  {daerahList.map((daerah) => (
                    <option key={daerah} value={daerah}>{daerah}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[450px] flex flex-col justify-center transition-all duration-300">
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Jenis Kendaraan</h3>
              <p className="text-gray-500">Pilih jenis kendaraan yang akan diderek</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {kendaraanOptions.map((item) => (
                <div
                  key={item.id}
                  className={`group p-8 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    formData.jenis_kendaraan === item.id
                      ? 'border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg'
                      : 'border-gray-200 hover:border-orange-300 hover:shadow-md bg-white'
                  }`}
                  onClick={() => handleChange('jenis_kendaraan')({ target: { value: item.id } })}
                >
                  <div className="flex items-center justify-center mb-5">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl transition-all duration-300 ${
                      formData.jenis_kendaraan === item.id
                        ? 'bg-orange-500 shadow-lg'
                        : 'bg-gradient-to-br from-blue-100 to-blue-200 group-hover:from-orange-100 group-hover:to-orange-200'
                    }`}>
                      {item.icon}
                    </div>
                  </div>
                  <h4 className="font-bold text-center text-lg text-gray-800">{item.label}</h4>
                </div>
              ))}
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[450px] flex flex-col justify-center transition-all duration-300">
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Jenis Pengiriman</h3>
              <p className="text-gray-500">Pilih metode layanan pengiriman yang sesuai</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {pengirimanOptions.map((item) => (
                <div
                  key={item.id}
                  className={`group p-10 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    formData.jenis_pengiriman === item.id
                      ? 'border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg'
                      : 'border-gray-200 hover:border-orange-300 hover:shadow-md bg-white'
                  }`}
                  onClick={() => handleChange('jenis_pengiriman')({ target: { value: item.id } })}
                >
                  <div className="flex items-center justify-center mb-5">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl transition-all duration-300 ${
                      formData.jenis_pengiriman === item.id
                        ? 'bg-orange-500 shadow-lg'
                        : 'bg-gradient-to-br from-blue-100 to-blue-200 group-hover:from-orange-100 group-hover:to-orange-200'
                    }`}>
                      {item.icon}
                    </div>
                  </div>
                  <h4 className="font-bold text-center text-xl text-gray-800">{item.label}</h4>
                </div>
              ))}
            </div>
          </div>
        );
        
      case 4:
        return (
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[450px] transition-all duration-300">
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Opsi Asuransi</h3>
              <p className="text-gray-500">Lindungi kendaraan Anda selama pengiriman</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {asuransiOptions.map((item) => (
                <div
                  key={item.id}
                  className={`group p-8 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    formData.asuransi === item.id
                      ? 'border-orange-500 bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg'
                      : 'border-gray-200 hover:border-orange-300 hover:shadow-md bg-white'
                  }`}
                  onClick={() => handleChange('asuransi')({ target: { value: item.id } })}
                >
                  <div className="flex items-center justify-center mb-5">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl transition-all duration-300 ${
                      formData.asuransi === item.id
                        ? 'bg-orange-500 shadow-lg'
                        : 'bg-gradient-to-br from-blue-100 to-blue-200 group-hover:from-orange-100 group-hover:to-orange-200'
                    }`}>
                      {item.icon}
                    </div>
                  </div>
                  <h4 className="font-bold text-center text-lg text-gray-800 mb-3">{item.label}</h4>
                  <p className="text-sm text-center text-gray-600 leading-relaxed">
                    {item.id === 'dengan'
                      ? 'Kendaraanmu akan menjadi tanggung jawab kami jika terjadi hal yang tidak terduga.'
                      : 'Kendaraanmu tidak sepenuhnya menjadi tanggung jawab kami jika terjadi hal yang tidak terduga.'}
                  </p>
                </div>
              ))}
            </div>

            {formData.asuransi === 'dengan' && (
              <div className="mt-8 p-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-200">
                <h4 className="font-bold text-xl mb-3 text-gray-800">Harga Kendaraan</h4>
                <p className="text-sm text-gray-600 mb-4">Biaya asuransi dihitung 5% dari harga kendaraan Anda</p>
                <input
                  type="number"
                  value={formData.harga_kendaraan}
                  onChange={handleChange('harga_kendaraan')}
                  placeholder="Contoh: 150000000"
                  className="w-full px-5 py-4 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-lg"
                />
              </div>
            )}
          </div>
        );
        
      case 5:
        return (
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300">
            <div className="text-center mb-10">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-5xl">✓</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-3">
                Rp {formData.harga_final.toLocaleString()}
              </h2>
              <p className="text-gray-500 text-lg">Total biaya pengiriman kendaraan Anda</p>
            </div>

            <div className="border-t-2 border-gray-100 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-5">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="font-semibold text-gray-600">Asal Daerah</span>
                    <span className="font-bold text-gray-800">{formData.daerah_asal || '-'}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="font-semibold text-gray-600">Jenis Kendaraan</span>
                    <span className="font-bold text-gray-800 text-right">
                      {kendaraanOptions.find(k => k.id === formData.jenis_kendaraan)?.label || '-'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="font-semibold text-gray-600">Asuransi</span>
                    <span className="font-bold text-gray-800">
                      {asuransiOptions.find(a => a.id === formData.asuransi)?.label || '-'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="font-semibold text-gray-600">Biaya Layanan</span>
                    <span className="font-bold text-orange-600">Rp {formData.harga_final.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="space-y-5">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="font-semibold text-gray-600">Tujuan Daerah</span>
                    <span className="font-bold text-gray-800">{formData.daerah_tujuan || '-'}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="font-semibold text-gray-600">Jenis Pengiriman</span>
                    <span className="font-bold text-gray-800 text-right">
                      {pengirimanOptions.find(p => p.id === formData.jenis_pengiriman)?.label || '-'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="font-semibold text-gray-600">Harga Kendaraan</span>
                    <span className="font-bold text-gray-800">
                      {formData.asuransi === 'dengan' && formData.harga_kendaraan
                        ? `Rp ${parseInt(formData.harga_kendaraan).toLocaleString()}`
                        : '-'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="font-semibold text-gray-600">Biaya Asuransi</span>
                    <span className="font-bold text-blue-600">
                      {formData.asuransi === 'dengan' && formData.harga_kendaraan
                        ? `Rp ${(parseInt(formData.harga_kendaraan) * 0.05).toLocaleString()}`
                        : '-'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 6:
        return (
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 space-y-8 transition-all duration-300">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Informasi Pemesan</h3>
              <p className="text-gray-500">Lengkapi data diri Anda untuk proses pemesanan</p>
            </div>
            
            <div className="space-y-4">
              <label htmlFor="nama_pemesan" className="text-sm font-semibold text-gray-700 uppercase tracking-wide block">
                Nama Lengkap
              </label>
              <input
                type="text"
                id="nama_pemesan"
                value={formData.nama_pemesan}
                onChange={handleChange('nama_pemesan')}
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
                placeholder="Masukkan nama lengkap Anda"
              />
            </div>
            
            <div className="space-y-4">
              <label htmlFor="alamat_pemesan" className="text-sm font-semibold text-gray-700 uppercase tracking-wide block">
                Alamat Lengkap
              </label>
              <textarea
                id="alamat_pemesan"
                value={formData.alamat_pemesan}
                onChange={handleChange('alamat_pemesan')}
                rows="3"
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
                placeholder="Masukkan alamat lengkap penjemputan/pengantaran"
              ></textarea>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label htmlFor="telpon_pemesan" className="text-sm font-semibold text-gray-700 uppercase tracking-wide block">
                  Nomor Telepon
                </label>
                <input
                  type="tel"
                  id="telpon_pemesan"
                  value={formData.telpon_pemesan}
                  onChange={handleChange('telpon_pemesan')}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
                  placeholder="Contoh: 081234567890"
                />
              </div>
              <div className="space-y-4">
                <label htmlFor="email_pemesan" className="text-sm font-semibold text-gray-700 uppercase tracking-wide block">
                  Email
                </label>
                <input
                  type="email"
                  id="email_pemesan"
                  value={formData.email_pemesan}
                  onChange={handleChange('email_pemesan')}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
                  placeholder="Contoh: email@anda.com"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <label htmlFor="catatan" className="text-sm font-semibold text-gray-700 uppercase tracking-wide block">
                Catatan Tambahan <span className="text-gray-400 normal-case">(Opsional)</span>
              </label>
              <textarea
                id="catatan"
                value={formData.catatan}
                onChange={handleChange('catatan')}
                rows="3"
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white"
                placeholder="Informasi tambahan terkait penjemputan atau kondisi kendaraan"
              ></textarea>
            </div>
          </div>
        );
        
      case 7:
        return (
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300">
            <div className="text-center mb-10">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-5xl">📋</span>
              </div>
              <h3 className="font-bold text-3xl text-gray-800 mb-2">Ringkasan Pemesanan Anda</h3>
              <p className="text-gray-500">Periksa kembali detail pemesanan sebelum konfirmasi</p>
            </div>
            
            <div className="space-y-6 p-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border-2 border-gray-100 mb-8">
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-600">Rute Pengiriman</span>
                <span className="font-bold text-gray-800 text-right">{formData.daerah_asal} → {formData.daerah_tujuan}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-600">Jenis Kendaraan</span>
                <span className="font-bold text-gray-800 text-right">{kendaraanOptions.find(k => k.id === formData.jenis_kendaraan)?.label || '-'}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-600">Jenis Layanan</span>
                <span className="font-bold text-gray-800 text-right">{pengirimanOptions.find(p => p.id === formData.jenis_pengiriman)?.label || '-'}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-600">Opsi Asuransi</span>
                <span className="font-bold text-gray-800 text-right">{asuransiOptions.find(a => a.id === formData.asuransi)?.label || '-'}</span>
              </div>
              {formData.asuransi === 'dengan' && (
                <div className="flex justify-between items-center py-3">
                  <span className="font-semibold text-gray-600">Harga Kendaraan</span>
                  <span className="font-bold text-gray-800 text-right">Rp {parseInt(formData.harga_kendaraan).toLocaleString()}</span>
                </div>
              )}
            </div>
            
            <h4 className="font-bold text-2xl text-gray-800 mb-6">Informasi Kontak Pemesan</h4>
            <div className="space-y-4 p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border-2 border-orange-100">
              <div className="flex items-start">
                <span className="font-semibold text-gray-600 w-32">Nama:</span>
                <span className="text-gray-800 font-medium flex-1">{formData.nama_pemesan || '-'}</span>
              </div>
              <div className="flex items-start">
                <span className="font-semibold text-gray-600 w-32">Telepon:</span>
                <span className="text-gray-800 font-medium flex-1">{formData.telpon_pemesan || '-'}</span>
              </div>
              <div className="flex items-start">
                <span className="font-semibold text-gray-600 w-32">Email:</span>
                <span className="text-gray-800 font-medium flex-1">{formData.email_pemesan || '-'}</span>
              </div>
              <div className="flex items-start">
                <span className="font-semibold text-gray-600 w-32">Alamat:</span>
                <span className="text-gray-800 font-medium flex-1">{formData.alamat_pemesan || '-'}</span>
              </div>
              {formData.catatan && (
                <div className="flex items-start">
                  <span className="font-semibold text-gray-600 w-32">Catatan:</span>
                  <span className="text-gray-800 font-medium flex-1">{formData.catatan}</span>
                </div>
              )}
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  const isConfirmDisabled = () => {
    switch (step) {
      case 1: return !formData.daerah_asal || !formData.daerah_tujuan;
      case 2: return !formData.jenis_kendaraan;
      case 3: return !formData.jenis_pengiriman;
      case 4: 
        if (!formData.asuransi) return true;
        if (formData.asuransi === 'dengan' && !formData.harga_kendaraan) return true;
        return false;
      case 5: return false;
      case 6: return !formData.nama_pemesan || !formData.telpon_pemesan;
      default: return false;
    }
  };

  const handleFinalSubmit = async () => {
    try {
      const response = await fetch('/api/pemesanan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Pesanan berhasil dibuat!');
        console.log('Data berhasil dikirim:', formData);
      } else {
        alert('Gagal menyimpan pesanan. Silakan coba lagi.');
      }
    } catch (error) {
      console.error('Error saat menyimpan pesanan:', error);
      alert('Terjadi kesalahan jaringan. Silakan coba lagi.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {stepLabels.map((label, index) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center relative">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl transition-all duration-300 ${
                      step >= index + 1
                        ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg scale-110'
                        : 'bg-white text-gray-400 border-2 border-gray-200'
                    }`}
                  >
                    {step > index + 1 ? '✓' : index + 1}
                  </div>
                  <div className={`mt-4 text-xs font-semibold text-center max-w-[100px] transition-all duration-300 ${
                    step >= index + 1 ? 'text-orange-600' : 'text-gray-400'
                  }`}>
                    {label}
                  </div>
                </div>
                {index < stepLabels.length - 1 && (
                  <div className="flex-1 mx-3 mb-8">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        step > index + 1 ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gray-200'
                      }`}
                    ></div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Konten Langkah */}
        <div className="mb-12">
          {renderStepContent()}
        </div>

        {/* Tombol Navigasi */}
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          {step > 1 && step !== 5 ? (
            <button
              onClick={prevStep}
              className="px-8 py-4 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl font-semibold hover:from-gray-200 hover:to-gray-300 transition-all duration-300 transform hover:scale-105 shadow-md"
            >
              ← Kembali
            </button>
          ) : (
            <div></div>
          )}

          {step < 5 && (
            <button
              onClick={nextStep}
              disabled={isConfirmDisabled()}
              className={`px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
                isConfirmDisabled()
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
              }`}
            >
              {step === 1
                ? 'Konfirmasi Rute →'
                : step === 2
                ? 'Konfirmasi Kendaraan →'
                : step === 3
                ? 'Konfirmasi Pengiriman →'
                : 'Konfirmasi Asuransi →'}
            </button>
          )}

          {step === 5 && (
            <div className="flex space-x-4 w-full justify-end">
              <button
                onClick={() => setStep(1)}
                className="px-8 py-4 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl font-semibold hover:from-gray-200 hover:to-gray-300 transition-all duration-300 transform hover:scale-105 shadow-md"
              >
                ✎ Ubah Pemesanan
              </button>
              <button
                onClick={nextStep}
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Lanjutkan →
              </button>
            </div>
          )}

          {step === 6 && (
            <button
              onClick={nextStep}
              disabled={isConfirmDisabled()}
              className={`px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
                isConfirmDisabled()
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
              }`}
            >
              Lanjut ke Konfirmasi →
            </button>
          )}

          {step === 7 && (
            <div className="flex space-x-4 w-full justify-between">
              <button
                onClick={resetForm}
                className="px-8 py-4 bg-gradient-to-r from-gray-400 to-gray-500 text-white rounded-xl font-semibold hover:from-gray-500 hover:to-gray-600 transition-all duration-300 transform hover:scale-105 shadow-md"
              >
                ↺ Kembali ke Awal
              </button>
              <button
                onClick={handleFinalSubmit}
                className="px-10 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                ✓ Buat Pesanan Sekarang
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PemesananContent;