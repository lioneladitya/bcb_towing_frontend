import React, { useState, useEffect } from "react";
import ProgressBar from "../Fragments/pemesanan/ProgressBar";
import StepRutePengiriman from "../Fragments/pemesanan/StepRutePengiriman";
import StepJenisKendaraan from "../Fragments/pemesanan/StepJenisKendaraan";
import StepJenisPengiriman from "../Fragments/pemesanan/StepJenisPengiriman";
import StepAsuransi from "../Fragments/pemesanan/StepAsuransi";
import StepRingkasanHarga from "../Fragments/pemesanan/StepRingkasanHarga";
import StepInformasiPemesan from "../Fragments/pemesanan/StepInformasiPemesan";
import StepKonfirmasi from "../Fragments/pemesanan/StepKonfirmasi";
import orderPriceApi from "../../api/landing/orderPriceApi";

function PemesananContent() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    daerah_asal: "",
    daerah_tujuan: "",
    jenis_kendaraan: "",
    jenis_pengiriman: "",
    asuransi: "",
    nama_pemesan: "",
    alamat_pemesan: "",
    telpon_pemesan: "",
    email_pemesan: "",
    catatan: "",
    harga_final: 0,
    harga_kendaraan: "",
  });

  const [hargaList, setHargaList] = useState([]); // data dari API order-prices active
  const [hargaKendaraan, setHargaKendaraan] = useState(0);
  const [hargaPengiriman, setHargaPengiriman] = useState(0); // base_price
  const [hargaAsuransi, setHargaAsuransi] = useState(0);

  const stepLabels = [
    "Rute Pengiriman",
    "Jenis Kendaraan",
    "Jenis Pengiriman",
    "Asuransi",
    "Ringkasan & Harga",
    "Informasi Pemesan",
    "Konfirmasi",
  ];

  // ambil harga aktif dari backend
  useEffect(() => {
    const fetchHarga = async () => {
      try {
        const res = await orderPriceApi.getActive();
        if (res.data?.success) setHargaList(res.data.data);
      } catch (err) {
        console.error("Gagal memuat harga aktif:", err);
      }
    };
    fetchHarga();
  }, []);

  // update hargaKendaraan ketika user mengisi harga_kendaraan (input asuransi)
  useEffect(() => {
    const val = parseInt(formData.harga_kendaraan);
    setHargaKendaraan(!isNaN(val) ? val : 0);
  }, [formData.harga_kendaraan]);

  // jika pilihan kendaraan / layanan / rute berubah -> lookup base_price dari hargaList
  useEffect(() => {
    const { daerah_asal, daerah_tujuan, jenis_kendaraan, jenis_pengiriman, asuransi } = formData;

    // cast ids
    const vehicleId = jenis_kendaraan ? parseInt(jenis_kendaraan) : null;
    const serviceId = jenis_pengiriman ? parseInt(jenis_pengiriman) : null;

    if (!vehicleId || !serviceId || !daerah_asal || !daerah_tujuan) {
      setHargaPengiriman(0);
      setHargaAsuransi(0);
      return;
    }

    // cari harga yang cocok: origin, destination, vehicle_type_id, service_type_id
    const matched = hargaList.find((h) =>
      h.origin === daerah_asal &&
      h.destination === daerah_tujuan &&
      Number(h.vehicle_type_id) === vehicleId &&
      Number(h.service_type_id) === serviceId &&
      h.is_active
    );

    if (matched) {
      const base = Number(matched.base_price) || 0;
      setHargaPengiriman(base);

      // insurance calculation: if backend returns insurance_option & insurance_rate
      if (asuransi === "dengan") {
        // if matched.insurance_option is boolean and matched.insurance_rate numeric
        const rate = Number(matched.insurance_rate || 0);
        const insuranceFromRate = rate > 0 ? base * rate : 0;
        // plus insurance from vehicle value (some flows had 5% of vehicle price) — choose vehicle input if provided
        const vehiclePrice = Number(formData.harga_kendaraan) || 0;
        const insuranceFromVehicle = vehiclePrice > 0 && !insuranceFromRate ? vehiclePrice * 0.05 : 0;
        const insurance = insuranceFromRate || insuranceFromVehicle;
        setHargaAsuransi(Math.round(insurance));
      } else {
        setHargaAsuransi(0);
      }
    } else {
      // tidak ketemu price untuk rute/kombinasi
      setHargaPengiriman(0);
      setHargaAsuransi(0);
    }
  }, [formData.daerah_asal, formData.daerah_tujuan, formData.jenis_kendaraan, formData.jenis_pengiriman, formData.asuransi, formData.harga_kendaraan, hargaList]);

  // hitung total
  useEffect(() => {
    const total = Number(hargaKendaraan || 0) + Number(hargaPengiriman || 0) + Number(hargaAsuransi || 0);
    setFormData((prev) => ({ ...prev, harga_final: Math.round(total) }));
  }, [hargaKendaraan, hargaPengiriman, hargaAsuransi]);

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);
  const resetForm = () => {
    setFormData({
      daerah_asal: "",
      daerah_tujuan: "",
      jenis_kendaraan: "",
      jenis_pengiriman: "",
      asuransi: "",
      nama_pemesan: "",
      alamat_pemesan: "",
      telpon_pemesan: "",
      email_pemesan: "",
      catatan: "",
      harga_final: 0,
      harga_kendaraan: "",
    });
    setHargaKendaraan(0);
    setHargaPengiriman(0);
    setHargaAsuransi(0);
    setStep(1);
  };

  const handleChange = (input) => (e) => {
    const value = e?.target?.value;
    setFormData((prev) => ({ ...prev, [input]: value }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <StepRutePengiriman formData={formData} handleChange={handleChange} />;
      case 2:
        return <StepJenisKendaraan formData={formData} handleChange={handleChange} />;
      case 3:
        return <StepJenisPengiriman formData={formData} handleChange={handleChange} />;
      case 4:
        return <StepAsuransi formData={formData} handleChange={handleChange} />;
      case 5:
        return <StepRingkasanHarga formData={formData} hargaKendaraan={hargaKendaraan} hargaPengiriman={hargaPengiriman} hargaAsuransi={hargaAsuransi} />;
      case 6:
        return <StepInformasiPemesan formData={formData} handleChange={handleChange} />;
      case 7:
        return <StepKonfirmasi formData={formData} resetForm={resetForm} onSuccess={(order)=> { console.log("order created", order); }} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <ProgressBar step={step} stepLabels={stepLabels} />
        <div className="mb-12">{renderStep()}</div>

        {/* Navigation Buttons (outer) */}
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          {step > 1 && step !== 5 ? (
            <button
              onClick={prevStep}
              className="px-8 py-4 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl font-semibold hover:from-gray-200 hover:to-gray-300 transition-all duration-300 transform hover:scale-105 shadow-md"
            >
              ← Kembali
            </button>
          ) : (
            <div />
          )}

          {/* Next / Confirm buttons */}
          {step < 5 && (
            <button
              onClick={nextStep}
              disabled={
                (step === 1 && (!formData.daerah_asal || !formData.daerah_tujuan)) ||
                (step === 2 && !formData.jenis_kendaraan) ||
                (step === 3 && !formData.jenis_pengiriman) ||
                (step === 4 && !formData.asuransi) ||
                false
              }
              className={`px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
                (step === 1 && (!formData.daerah_asal || !formData.daerah_tujuan)) ||
                (step === 2 && !formData.jenis_kendaraan) ||
                (step === 3 && !formData.jenis_pengiriman) ||
                (step === 4 && !formData.asuransi)
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
              }`}
            >
              {step === 1 ? "Konfirmasi Rute →" : step === 2 ? "Konfirmasi Kendaraan →" : step === 3 ? "Konfirmasi Pengiriman →" : "Konfirmasi Asuransi →"}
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
              disabled={!formData.nama_pemesan || !formData.telpon_pemesan}
              className={`px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
                !formData.nama_pemesan || !formData.telpon_pemesan ? "bg-gray-300 cursor-not-allowed" : "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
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
              {/* Submit handled inside StepKonfirmasi */}
              <div />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PemesananContent;