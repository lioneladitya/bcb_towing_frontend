// src/pages/pemesanan/PemesananContent.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../../components/Fragments/pemesanan/ProgressBar";
import StepRutePengiriman from "../../components/Fragments/pemesanan/StepRutePengiriman";
import StepJenisKendaraan from "../../components/Fragments/pemesanan/StepJenisKendaraan";
import StepJenisPengiriman from "../../components/Fragments/pemesanan/StepJenisPengiriman";
import StepAsuransi from "../../components/Fragments/pemesanan/StepAsuransi";
import StepRingkasanHarga from "../../components/Fragments/pemesanan/StepRingkasanHarga";
import StepInformasiPemesan from "../../components/Fragments/pemesanan/StepInformasiPemesan";
import StepKonfirmasi from "../../components/Fragments/pemesanan/StepKonfirmasi";
import TawkToChat from "../../components/Fragments/TawkToChat";
// import TawkControl from "../../components/Fragments/TawkControl";
import orderPriceApi from "../../api/landing/orderPriceApi";
import customerGuestApi from "../../api/landing/customerGuestApi";
import orderApi from "../../api/landing/orderApi";
import BackgroundBlob from "../../components/Elements/Background/BackgroundBlob";
import Alert from "../../components/Elements/Alert/Alert";
import { useAlert } from "../../hooks/UseAlert";

const INSURANCE_PERCENT = 0.002;
const MIN_INSURANCE = 100000;

function PemesananContent() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { alert, showAlert, hideAlert } = useAlert();

  const [formData, setFormData] = useState({
    provinsi_asal_id: "",
    kabupaten_asal_id: "",
    kecamatan_asal_id: "",
    kelurahan_asal_id: "",
    provinsi_tujuan_id: "",
    kabupaten_tujuan_id: "",
    kecamatan_tujuan_id: "",
    kelurahan_tujuan_id: "",
    jenis_kendaraan: "",
    jenis_kendaraan_nama: "",
    jenis_pengiriman: "",
    jenis_pengiriman_nama: "",
    asuransi: "",
    nama_pemesan: "",
    alamat_pemesan: "",
    telpon_pemesan: "",
    email_pemesan: "",
    catatan: "",
    harga_final: 0,
    harga_kendaraan: "",
  });

  const [kabupatenAsalName, setKabupatenAsalName] = useState("");
  const [kabupatenTujuanName, setKabupatenTujuanName] = useState("");
  const [alamatAsal, setAlamatAsal] = useState("");
  const [alamatTujuan, setAlamatTujuan] = useState("");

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

  const isServiceAvailable =
    matchedPrice !== null && hargaPengiriman > 0 && isPriceLoaded;

  // Fetch harga aktif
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

  // Hitung harga pengiriman + asuransi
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

    setMatchedPrice(matched || null);
    setIsPriceLoaded(true);

    if (matched) {
      const base = Number(matched.base_price) || 0;
      setHargaPengiriman(base);

      if (asuransi === "dengan") {
        const vehiclePrice = Number(harga_kendaraan) || 0;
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

  // Hitung total
  useEffect(() => {
    const total = hargaPengiriman + hargaAsuransi;
    setFormData((prev) => ({ ...prev, harga_final: Math.round(total) }));
  }, [hargaPengiriman, hargaAsuransi]);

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
      jenis_kendaraan_nama: "",
      jenis_pengiriman: "",
      jenis_pengiriman_nama: "",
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

  // Submit final
  const handleFinalSubmit = async () => {
    try {
      setLoading(true);

      // 1. Buat customer guest
      const guestPayload = {
        name: formData.nama_pemesan,
        phone: formData.telpon_pemesan,
        email: formData.email_pemesan,
        address: formData.alamat_pemesan,
        note: formData.catatan,
        pickup_date: null,
      };

      const guestRes = await customerGuestApi.create(guestPayload);
      if (!guestRes.data?.success || !guestRes.data?.data?.id) {
        throw new Error(
          guestRes.data?.message || "Gagal menyimpan data pemesan"
        );
      }

      const customerGuestId = guestRes.data.data.id;

      // 2. Buat order
      const orderPayload = {
        customer_guest_id: customerGuestId,
        order_price_id: matchedPrice?.id || null,
        vehicle_type_id: Number(formData.jenis_kendaraan),
        service_type_id: Number(formData.jenis_pengiriman),
        insurance_option:
          formData.asuransi === "dengan" ? "Dengan Asuransi" : "Tanpa Asuransi",
        vehicle_price: Number(formData.harga_kendaraan) || 0,
        estimated_price: formData.harga_final,
        status: 0,
        origin_province: formData.provinsi_asal_id,
        origin_district: formData.kabupaten_asal_id,
        origin_subdistrict: formData.kecamatan_asal_id,
        origin_village: formData.kelurahan_asal_id,
        destination_province: formData.provinsi_tujuan_id,
        destination_district: formData.kabupaten_tujuan_id,
        destination_subdistrict: formData.kecamatan_tujuan_id,
        destination_village: formData.kelurahan_tujuan_id,
      };

      const orderRes = await orderApi.create(orderPayload);
      if (!orderRes.data?.success || !orderRes.data?.data) {
        throw new Error(orderRes.data?.message || "Gagal membuat pemesanan");
      }

      const order = orderRes.data.data;

      // Alert sukses
      showAlert({
        type: "success",
        title: "Pemesanan Berhasil Dibuat!",
        message: `Terima kasih ${formData.nama_pemesan}, pesanan Anda telah diterima dan akan segera diproses.`,
        duration: 2500,
      });

      console.log("✅ Order created:", order);

      // Redirect ke halaman sukses setelah sedikit delay
      setTimeout(() => {
        resetForm();
        navigate("/pesanan/sukses", { state: { order } });
      }, 1800);
    } catch (err) {
      console.error(err);
      showAlert({
        type: "error",
        title: "Terjadi Kesalahan",
        message: err.message || "Gagal membuat pemesanan. Silakan coba lagi.",
        duration: 7000,
      });
    } finally {
      setLoading(false);
    }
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
            matchedPrice={matchedPrice}
            kabupatenAsalName={kabupatenAsalName}
            kabupatenTujuanName={kabupatenTujuanName}
            alamatAsal={alamatAsal}
            alamatTujuan={alamatTujuan}
            vehicleLabel={formData.jenis_kendaraan_nama}
            serviceLabel={formData.jenis_pengiriman_nama}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 relative overflow-hidden">
      {/* Alert */}
      <Alert
        type={alert.type}
        title={alert.title}
        message={alert.message}
        duration={alert.duration}
        show={alert.show}
        onClose={hideAlert}
      />

      <BackgroundBlob />
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <ProgressBar step={step} stepLabels={stepLabels} />
        <div className="mb-12">{renderStep()}</div>

        {/* === NAVIGATION BUTTONS === */}
        <div className="flex justify-between items-center bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-gray-100/50">
          {step > 1 && step !== 5 && step !== 7 ? (
            <button
              onClick={prevStep}
              disabled={loading}
              className="group relative px-8 py-3.5 bg-white text-gray-600 rounded-xl font-medium border border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-sm hover:shadow-md overflow-hidden disabled:opacity-60"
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
              <button
                onClick={() => setStep(1)}
                className="group relative px-8 py-3.5 bg-white/90 backdrop-blur-sm text-slate-600 rounded-xl font-medium border border-slate-200/60 hover:border-slate-300 transition-all duration-300 shadow-sm hover:shadow-md overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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

              <button
                onClick={nextStep}
                disabled={!isServiceAvailable}
                className={`
                  group relative px-10 py-3.5 rounded-xl font-semibold transition-all duration-300 overflow-hidden
                  ${
                    !isServiceAvailable
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                      : "bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl shadow-blue-200/60 hover:shadow-blue-300/70"
                  }
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-white/10 to-transparent" />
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
            <div className="flex gap-4 w-full justify-end">
              <button
                onClick={resetForm}
                disabled={loading}
                className="group relative px-8 py-3.5 bg-white/90 backdrop-blur-sm text-slate-600 rounded-xl font-medium border border-slate-200/60 hover:border-slate-300 transition-all duration-300 shadow-sm hover:shadow-md overflow-hidden disabled:opacity-60"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  <span className="tracking-wide">Kembali ke Awal</span>
                </span>
              </button>

              <button
                onClick={handleFinalSubmit}
                disabled={loading}
                className={`
                  group relative px-10 py-3.5 rounded-xl font-semibold transition-all duration-300 overflow-hidden
                  ${
                    loading
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                      : "bg-gradient-to-br from-green-500 via-emerald-600 to-green-700 hover:from-green-600 hover:via-emerald-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl shadow-green-200/60 hover:shadow-green-300/70"
                  }
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-white/10 to-transparent" />
                <span className="relative z-10 flex items-center gap-2.5">
                  {loading ? (
                    <>
                      <svg
                        className="w-4 h-4 animate-spin"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                      <span className="tracking-wide">Memproses...</span>
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="tracking-wide">
                        Buat Pesanan Sekarang
                      </span>
                    </>
                  )}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tawk.to Live Chat - Hanya muncul di halaman pemesanan */}
      <TawkToChat />
    
    </div>
  );
}

export default PemesananContent;
