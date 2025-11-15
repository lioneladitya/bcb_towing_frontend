// src/components/Fragments/pemesanan/PemesananContent.jsx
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
import BackgroundBlob from "../Elements/Background/BackgroundBlob";

// KONSTANTA ASURANSI (ubah ke 0.002 untuk 0,2%)
const INSURANCE_PERCENT = 0.002; // 0,2% dari harga kendaraan
const MIN_INSURANCE = 100000; // premi minimal

function PemesananContent() {
  const [step, setStep] = useState(1);

  // === FORM DATA (STATE UTAMA) ===
  const [formData, setFormData] = useState({
    provinsi_asal_id: "",
    kabupaten_asal_id: "",
    kecamatan_asal_id: "",
    kelurahan_asal_id: "",
    provinsi_tujuan_id: "",
    kabupaten_tujuan_id: "",
    kecamatan_tujuan_id: "",
    kelurahan_tujuan_id: "",
    jenis_kendaraan: "", // vehicle_type_id
    jenis_pengiriman: "", // service_type_id
    asuransi: "",
    nama_pemesan: "",
    alamat_pemesan: "",
    telpon_pemesan: "",
    email_pemesan: "",
    catatan: "",
    harga_final: 0, // total biaya (ongkir + asuransi)
    harga_kendaraan: "", // nilai kendaraan (untuk hitung asuransi)
  });

  // === STATE TAMBAHAN (DERIVED / BANTUAN) ===
  const [kabupatenAsalName, setKabupatenAsalName] = useState("");
  const [kabupatenTujuanName, setKabupatenTujuanName] = useState("");
  const [alamatAsal, setAlamatAsal] = useState(""); // alamat lengkap asal
  const [alamatTujuan, setAlamatTujuan] = useState(""); // alamat lengkap tujuan

  const [hargaList, setHargaList] = useState([]);
  const [matchedPrice, setMatchedPrice] = useState(null);
  const [hargaPengiriman, setHargaPengiriman] = useState(0);
  const [hargaAsuransi, setHargaAsuransi] = useState(0);
  const [isHargaListLoaded, setIsHargaListLoaded] = useState(false);
  const [isPriceLoaded, setIsPriceLoaded] = useState(false);

  const hargaKendaraan = Number(formData.harga_kendaraan) || 0;

  const stepLabels = [
    "Rute Pengiriman",
    "Jenis Kendaraan",
    "Jenis Pengiriman",
    "Asuransi",
    "Ringkasan & Harga",
    "Informasi Pemesan",
    "Konfirmasi",
  ];

  // === FETCH DATA HARGA DARI BACKEND (sekali di awal) ===
  useEffect(() => {
    const fetchHarga = async () => {
      try {
        const res = await orderPriceApi.getActive();
        if (res.data?.success) {
          setHargaList(res.data.data || []);
        }
      } catch (err) {
        console.error("❌ Gagal memuat harga aktif:", err);
      } finally {
        setIsHargaListLoaded(true);
      }
    };
    fetchHarga();
  }, []);

  // === CARI HARGA BERDASARKAN DATA (berbasis ID kabupaten) ===
  useEffect(() => {
    const {
      jenis_kendaraan,
      jenis_pengiriman,
      asuransi,
      harga_kendaraan,
      kabupaten_asal_id,
      kabupaten_tujuan_id,
    } = formData;

    const vehicleId = jenis_kendaraan ? Number(jenis_kendaraan) : null;
    const serviceId = jenis_pengiriman ? Number(jenis_pengiriman) : null;
    const originDistrictId = kabupaten_asal_id
      ? Number(kabupaten_asal_id)
      : null;
    const destinationDistrictId = kabupaten_tujuan_id
      ? Number(kabupaten_tujuan_id)
      : null;

    if (
      !vehicleId ||
      !serviceId ||
      !originDistrictId ||
      !destinationDistrictId ||
      !isHargaListLoaded
    ) {
      setHargaPengiriman(0);
      setHargaAsuransi(0);
      setMatchedPrice(null);
      setIsPriceLoaded(false);
      return;
    }

    const matched = hargaList.find((h) => {
      return (
        Number(h.vehicle_type_id) === vehicleId &&
        Number(h.service_type_id) === serviceId &&
        Number(h.origin_district_id) === originDistrictId &&
        Number(h.destination_district_id) === destinationDistrictId &&
        h.is_active
      );
    });

    console.log("🔍 Cek pencocokan harga:", {
      vehicleId,
      serviceId,
      originDistrictId,
      destinationDistrictId,
      matched,
    });

    setMatchedPrice(matched || null);
    setIsPriceLoaded(true);

    if (matched) {
      const base = Number(matched.base_price) || 0;
      setHargaPengiriman(base);

      if (asuransi === "dengan") {
        const vehiclePrice = Number(harga_kendaraan) || 0;

        // premi = 0,2% dari harga kendaraan, minimal MIN_INSURANCE
        const insurance =
          vehiclePrice > 0
            ? Math.max(
                MIN_INSURANCE,
                Math.round(vehiclePrice * INSURANCE_PERCENT)
              )
            : 0;

        setHargaAsuransi(insurance);
      } else {
        setHargaAsuransi(0);
      }
    } else {
      setHargaPengiriman(0);
      setHargaAsuransi(0);
    }
  }, [
    formData.jenis_kendaraan,
    formData.jenis_pengiriman,
    formData.asuransi,
    formData.harga_kendaraan,
    formData.kabupaten_asal_id,
    formData.kabupaten_tujuan_id,
    hargaList,
    isHargaListLoaded,
  ]);

  // === HITUNG TOTAL ===
  useEffect(() => {
    const total = hargaPengiriman + hargaAsuransi;
    setFormData((prev) => ({ ...prev, harga_final: Math.round(total) }));
  }, [hargaPengiriman, hargaAsuransi]);

  // === HANDLER UMUM UNTUK FIELD INPUT ===
  const handleChange = (input) => (e) => {
    const value = e?.target?.value ?? "";
    setFormData((prev) => ({ ...prev, [input]: value }));
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const resetForm = () => {
    setFormData({
      provinsi_asal_id: "",
      kabupaten_asal_id: "",
      kecamatan_asal_id: "",
      kelurahan_asal_id: "",
      provinsi_tujuan_id: "",
      kabupaten_tujuan_id: "",
      kecamatan_tujuan_id: "",
      kelurahan_tujuan_id: "",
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
    setKabupatenAsalName("");
    setKabupatenTujuanName("");
    setAlamatAsal("");
    setAlamatTujuan("");
    setHargaPengiriman(0);
    setHargaAsuransi(0);
    setMatchedPrice(null);
    setStep(1);
  };

  const isStep1Valid =
    formData.provinsi_asal_id &&
    formData.kabupaten_asal_id &&
    formData.kecamatan_asal_id &&
    formData.kelurahan_asal_id &&
    formData.provinsi_tujuan_id &&
    formData.kabupaten_tujuan_id &&
    formData.kecamatan_tujuan_id &&
    formData.kelurahan_tujuan_id;

  // === RENDER STEP ===
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <StepRutePengiriman
            formData={formData}
            setFormData={setFormData}
            setKabupatenAsalName={setKabupatenAsalName}
            setKabupatenTujuanName={setKabupatenTujuanName}
            setAlamatAsal={setAlamatAsal}
            setAlamatTujuan={setAlamatTujuan}
          />
        );
      case 2:
        return (
          <StepJenisKendaraan formData={formData} setFormData={setFormData} />
        );
      case 3:
        return (
          <StepJenisPengiriman formData={formData} setFormData={setFormData} />
        );
      case 4:
        return (
          <StepAsuransi
            formData={formData}
            setFormData={setFormData}
            matchedPrice={matchedPrice}
          />
        );
      case 5:
        return (
          <StepRingkasanHarga
            formData={formData}
            hargaKendaraan={hargaKendaraan}
            hargaPengiriman={hargaPengiriman}
            hargaAsuransi={hargaAsuransi}
            matchedPrice={matchedPrice}
            kabupatenAsalName={kabupatenAsalName}
            kabupatenTujuanName={kabupatenTujuanName}
            alamatAsal={alamatAsal}
            alamatTujuan={alamatTujuan}
          />
        );
      case 6:
        return (
          <StepInformasiPemesan
            formData={formData}
            handleChange={handleChange}
          />
        );
      case 7:
        return (
          <StepKonfirmasi
            formData={formData}
            resetForm={resetForm}
            onSuccess={(order) => console.log("✅ Order created:", order)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 relative overflow-hidden">
      {/* Background Blob Component */}
      <BackgroundBlob />

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <ProgressBar step={step} stepLabels={stepLabels} />
        <div className="mb-12">{renderStep()}</div>

        {/* === NAVIGATION BUTTONS === */}
        <div className="flex justify-between items-center bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-gray-100/50">
          {step > 1 && step !== 5 ? (
            <button
              onClick={prevStep}
              className="group relative px-8 py-3.5 bg-white text-gray-600 rounded-xl font-medium border border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-sm hover:shadow-md overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Kembali
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          ) : (
            <div />
          )}

          {step < 5 && (
            <button
              onClick={nextStep}
              disabled={
                (step === 1 && !isStep1Valid) ||
                (step === 2 && !formData.jenis_kendaraan) ||
                (step === 3 && !formData.jenis_pengiriman) ||
                (step === 4 && !formData.asuransi)
              }
              className={`
                group relative px-8 py-3.5 rounded-xl font-medium text-white
                transition-all duration-300 overflow-hidden
                ${
                  (step === 1 && !isStep1Valid) ||
                  (step === 2 && !formData.jenis_kendaraan) ||
                  (step === 3 && !formData.jenis_pengiriman) ||
                  (step === 4 && !formData.asuransi)
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                    : "bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-md hover:shadow-lg shadow-blue-200/50"
                }
              `}
            >
              <span className="relative z-10 flex items-center gap-2">
                {step === 1
                  ? "Konfirmasi Rute"
                  : step === 2
                  ? "Konfirmasi Kendaraan"
                  : step === 3
                  ? "Konfirmasi Pengiriman"
                  : "Konfirmasi Asuransi"}
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
              {!(
                (step === 1 && !isStep1Valid) ||
                (step === 2 && !formData.jenis_kendaraan) ||
                (step === 3 && !formData.jenis_pengiriman) ||
                (step === 4 && !formData.asuransi)
              ) && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              )}
            </button>
          )}

          {step === 5 && (
            <div className="flex gap-4 w-full justify-end">
              {/* Secondary Button - Ubah Pemesanan */}
              <button
                onClick={() => setStep(1)}
                className="group relative px-8 py-3.5 bg-white/90 backdrop-blur-sm text-slate-600 rounded-xl font-medium border border-slate-200/60 hover:border-slate-300 transition-all duration-300 shadow-sm hover:shadow-md overflow-hidden"
              >
                {/* Hover Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Button Content */}
                <span className="relative z-10 flex items-center gap-2.5">
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11 17l-5-5m0 0l5-5m-5 5h12"
                    />
                  </svg>
                  <span className="tracking-wide">Ubah Pemesanan</span>
                </span>
              </button>

              {/* Primary Button - Lanjutkan (Elegant Blue) */}
              <button
                onClick={nextStep}
                className="group relative px-10 py-3.5 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl shadow-blue-200/60 hover:shadow-blue-300/70 overflow-hidden"
              >
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                {/* Subtle Glow on Hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-white/10 to-transparent" />

                {/* Button Content */}
                <span className="relative z-10 flex items-center gap-2.5">
                  <span className="tracking-wide">Lanjutkan</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
              </button>
            </div>
          )}

          {step === 6 && (
            <button
              onClick={nextStep}
              disabled={!formData.nama_pemesan || !formData.telpon_pemesan}
              className={`
                group relative px-8 py-3.5 rounded-xl font-medium text-white
                transition-all duration-300 overflow-hidden
                ${
                  !formData.nama_pemesan || !formData.telpon_pemesan
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                    : "bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-md hover:shadow-lg shadow-blue-200/50"
                }
              `}
            >
              <span className="relative z-10 flex items-center gap-2">
                Lanjut ke Konfirmasi
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
              {formData.nama_pemesan && formData.telpon_pemesan && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              )}
            </button>
          )}

          {step === 7 && (
            <div className="flex w-full justify-between">
              <button
                onClick={resetForm}
                className="group relative px-8 py-3.5 bg-white text-gray-600 rounded-xl font-medium border border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-sm hover:shadow-md overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  Kembali ke Awal
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              <div />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PemesananContent;
