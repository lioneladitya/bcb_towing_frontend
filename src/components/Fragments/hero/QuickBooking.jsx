import React, { useState, useEffect } from "react";
import {
  MapPin,
  Package,
  Shield,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Truck,
  MessageCircle,
} from "lucide-react";
import BackgroundBlob from "../../Elements/Background/BackgroundBlob";
import wilayahApi from "../../../api/landing/wilayahApi";
import vehicleTypeApi from "../../../api/landing/vehicleTypeApi";
import serviceTypeApi from "../../../api/landing/serviceTypeApi";
import orderPriceApi from "../../../api/landing/orderPriceApi";

const MotionWrapper = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
    >
      {children}
    </div>
  );
};

function QuickBooking() {
  const [formData, setFormData] = useState({
    provinsi_asal_id: "",
    kabupaten_asal_id: "",
    provinsi_tujuan_id: "",
    kabupaten_tujuan_id: "",
    jenis_kendaraan: "", // vehicle_type_id
    jenis_pengiriman: "", // service_type_id
    asuransi: "",
    harga_kendaraan: "", // disimpan sebagai string angka, ditampilkan format rupiah
    harga_final: 0,
    found: null,
  });

  const [provinsiList, setProvinsiList] = useState([]);
  const [kabupatenAsalList, setKabupatenAsalList] = useState([]);
  const [kabupatenTujuanList, setKabupatenTujuanList] = useState([]);
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [hargaList, setHargaList] = useState([]);
  const [matchedPrice, setMatchedPrice] = useState(null);

  const [loadingHarga, setLoadingHarga] = useState(false);

  // Load master: provinsi, vehicle type, service type, harga aktif
  useEffect(() => {
    const loadMasters = async () => {
      try {
        const [provRes, vRes, sRes, priceRes] = await Promise.all([
          wilayahApi.getProvinsi(),
          vehicleTypeApi(),
          serviceTypeApi(),
          orderPriceApi.getActive(),
        ]);

        if (provRes.data?.success) setProvinsiList(provRes.data.data || []);
        if (Array.isArray(vRes)) setVehicleTypes(vRes);
        if (Array.isArray(sRes)) setServiceTypes(sRes);
        if (priceRes.data?.success) setHargaList(priceRes.data.data || []);
      } catch (e) {
        console.error("Gagal load master quick booking:", e);
      }
    };
    loadMasters();
  }, []);

  // Load kabupaten asal
  useEffect(() => {
    const loadKabAsal = async () => {
      if (!formData.provinsi_asal_id) {
        setKabupatenAsalList([]);
        setFormData((prev) => ({ ...prev, kabupaten_asal_id: "" }));
        return;
      }
      try {
        const res = await wilayahApi.getKabupaten(formData.provinsi_asal_id);
        if (res.data?.success) setKabupatenAsalList(res.data.data || []);
      } catch (e) {
        console.error("Gagal load kabupaten asal quick booking:", e);
      }
    };
    loadKabAsal();
  }, [formData.provinsi_asal_id]);

  // Load kabupaten tujuan
  useEffect(() => {
    const loadKabTujuan = async () => {
      if (!formData.provinsi_tujuan_id) {
        setKabupatenTujuanList([]);
        setFormData((prev) => ({ ...prev, kabupaten_tujuan_id: "" }));
        return;
      }
      try {
        const res = await wilayahApi.getKabupaten(formData.provinsi_tujuan_id);
        if (res.data?.success) setKabupatenTujuanList(res.data.data || []);
      } catch (e) {
        console.error("Gagal load kabupaten tujuan quick booking:", e);
      }
    };
    loadKabTujuan();
  }, [formData.provinsi_tujuan_id]);

  // Hitung harga dari t_order_price (sama seperti halaman utama)
  useEffect(() => {
    const {
      jenis_kendaraan,
      jenis_pengiriman,
      kabupaten_asal_id,
      kabupaten_tujuan_id,
      asuransi,
      harga_kendaraan,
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
      !hargaList.length
    ) {
      setMatchedPrice(null);
      setFormData((prev) => ({ ...prev, harga_final: 0 }));
      return;
    }

    setLoadingHarga(true);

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

    if (matched) {
      const base = Number(matched.base_price) || 0;
      let total = base;

      // 0,2% dari harga kendaraan
      if (asuransi === "dengan") {
        const vehiclePrice = Number(harga_kendaraan) || 0;
        const insurance =
          vehiclePrice > 0 ? Math.round(vehiclePrice * 0.002) : 0;
        total += insurance;
      }

      setFormData((prev) => ({ ...prev, harga_final: total }));
    } else {
      setFormData((prev) => ({ ...prev, harga_final: 0 }));
    }

    setLoadingHarga(false);
  }, [
    formData.jenis_kendaraan,
    formData.jenis_pengiriman,
    formData.kabupaten_asal_id,
    formData.kabupaten_tujuan_id,
    formData.asuransi,
    formData.harga_kendaraan,
    hargaList,
  ]);

  const canCheck =
    formData.provinsi_asal_id &&
    formData.kabupaten_asal_id &&
    formData.provinsi_tujuan_id &&
    formData.kabupaten_tujuan_id &&
    formData.jenis_kendaraan &&
    formData.jenis_pengiriman;

  const handleCekHarga = () => {
    if (!canCheck || !matchedPrice) {
      setFormData((prev) => ({ ...prev, found: false }));
      return;
    }
    if (formData.kabupaten_asal_id === formData.kabupaten_tujuan_id) {
      setFormData((prev) => ({ ...prev, found: false }));
      return;
    }
    setFormData((prev) => ({ ...prev, found: true }));
  };

  const handleChange = (input) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [input]: value, found: null }));
  };

  // input harga kendaraan dengan format 100.000.000
  const handleHargaKendaraanChange = (e) => {
    const raw = e.target.value;
    const numeric = raw.replace(/\D/g, ""); // buang semua non-digit
    setFormData((prev) => ({
      ...prev,
      harga_kendaraan: numeric,
      found: null,
    }));
  };

  const handleBuatPesanan = () => {
    window.storage?.set(
      "quickBookingData",
      JSON.stringify({ ...formData, matchedPrice })
    );
    window.location.href = "/pemesanan";
  };

  const handleWhatsApp = () => {
    if (!matchedPrice) return;

    const vt = vehicleTypes.find(
      (v) => String(v.id) === String(formData.jenis_kendaraan)
    );
    const st = serviceTypes.find(
      (s) => String(s.id) === String(formData.jenis_pengiriman)
    );

    const baseUrl = "https://wa.me/6281234567890"; // ganti nomor CS
    const text = encodeURIComponent(
      `Halo, saya ingin menanyakan estimasi derek:\n\n` +
        `Asal Kab ID: ${formData.kabupaten_asal_id}\n` +
        `Tujuan Kab ID: ${formData.kabupaten_tujuan_id}\n` +
        `Jenis Kendaraan: ${vt?.name || formData.jenis_kendaraan}\n` +
        `Jenis Layanan: ${st?.name || formData.jenis_pengiriman}\n` +
        `Estimasi Biaya: Rp ${formData.harga_final.toLocaleString("id-ID")}`
    );
    window.open(`${baseUrl}?text=${text}`, "_blank");
  };

  const resetResultOnly = () =>
    setFormData((prev) => ({ ...prev, found: null }));

  return (
    <div className="relative min-h-screen py-16 px-4 overflow-hidden">
      <BackgroundBlob />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <MotionWrapper delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Truck className="w-4 h-4" />
              PEMESANAN CEPAT
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Cek <span className="text-blue-600">Estimasi Harga</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Gunakan pemesanan cepat untuk melihat estimasi biaya derek
              berdasarkan rute dan jenis layanan yang tersedia.
            </p>
          </div>
        </MotionWrapper>

        {/* Form */}
        <MotionWrapper delay={200}>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-white/50 max-w-5xl mx-auto">
            {/* Rute asal & tujuan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Provinsi Asal
                </label>
                <select
                  value={formData.provinsi_asal_id}
                  onChange={handleChange("provinsi_asal_id")}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih provinsi asal...</option>
                  {provinsiList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Kabupaten/Kota Asal
                </label>
                <select
                  value={formData.kabupaten_asal_id}
                  onChange={handleChange("kabupaten_asal_id")}
                  disabled={!kabupatenAsalList.length}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all disabled:bg-gray-100 disabled:text-gray-400"
                >
                  <option value="">
                    {kabupatenAsalList.length
                      ? "Pilih kabupaten/kota asal..."
                      : "Pilih provinsi dulu"}
                  </option>
                  {kabupatenAsalList.map((k) => (
                    <option key={k.id} value={k.id}>
                      {k.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Provinsi Tujuan
                </label>
                <select
                  value={formData.provinsi_tujuan_id}
                  onChange={handleChange("provinsi_tujuan_id")}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih provinsi tujuan...</option>
                  {provinsiList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Kabupaten/Kota Tujuan
                </label>
                <select
                  value={formData.kabupaten_tujuan_id}
                  onChange={handleChange("kabupaten_tujuan_id")}
                  disabled={!kabupatenTujuanList.length}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all disabled:bg-gray-100 disabled:text-gray-400"
                >
                  <option value="">
                    {kabupatenTujuanList.length
                      ? "Pilih kabupaten/kota tujuan..."
                      : "Pilih provinsi dulu"}
                  </option>
                  {kabupatenTujuanList.map((k) => (
                    <option key={k.id} value={k.id}>
                      {k.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Jenis kendaraan, layanan, asuransi */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Package className="w-4 h-4 text-blue-600" />
                  Jenis Kendaraan
                </label>
                <select
                  value={formData.jenis_kendaraan}
                  onChange={handleChange("jenis_kendaraan")}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih jenis kendaraan...</option>
                  {vehicleTypes.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Truck className="w-4 h-4 text-blue-600" />
                  Jenis Pengiriman
                </label>
                <select
                  value={formData.jenis_pengiriman}
                  onChange={handleChange("jenis_pengiriman")}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih jenis pengiriman...</option>
                  {serviceTypes.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Shield className="w-4 h-4 text-blue-600" />
                  Asuransi
                </label>
                <select
                  value={formData.asuransi}
                  onChange={handleChange("asuransi")}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                >
                  <option value="">Pilih asuransi...</option>
                  <option value="dengan">Dengan Asuransi</option>
                  <option value="tanpa">Tanpa Asuransi</option>
                </select>
              </div>
            </div>

            {/* Harga kendaraan */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                  Harga Kendaraan
                </label>
                <input
                  type="text"
                  placeholder="Masukkan harga kendaraan"
                  value={
                    formData.harga_kendaraan
                      ? Number(formData.harga_kendaraan).toLocaleString("id-ID")
                      : ""
                  }
                  onChange={handleHargaKendaraanChange}
                  disabled={formData.asuransi !== "dengan"}
                  className={`w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    formData.asuransi !== "dengan"
                      ? "bg-gray-100 cursor-not-allowed text-gray-400"
                      : "bg-white"
                  }`}
                />
              </div>
            </div>

            {/* Button cek harga */}
            <button
              onClick={handleCekHarga}
              disabled={!canCheck || loadingHarga}
              className={`w-full py-4 rounded-xl font-semibold text-white transition-all transform ${
                !canCheck || loadingHarga
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 hover:scale-105 shadow-lg hover:shadow-xl"
              }`}
            >
              {loadingHarga ? "Menghitung..." : "Cek Harga Sekarang"}
            </button>
          </div>
        </MotionWrapper>

        {/* Hasil ditemukan */}
        {formData.found === true && (
          <MotionWrapper delay={400}>
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-white/50 max-w-5xl mx-auto mt-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  Rp {formData.harga_final.toLocaleString("id-ID")}
                </h3>
                <p className="text-gray-600">
                  Estimasi biaya untuk rute dan layanan yang kamu pilih.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleWhatsApp}
                  className="flex-1 px-6 py-3 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  Hubungi via WhatsApp
                </button>
                <button
                  onClick={handleBuatPesanan}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                >
                  <Truck className="w-4 h-4" />
                  Buat Pesanan
                </button>
                <button
                  onClick={resetResultOnly}
                  className="flex-1 px-6 py-3 bg-white text-blue-600 border border-blue-500 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                >
                  <AlertCircle className="w-4 h-4" />
                  Cari Rute Lain
                </button>
              </div>
            </div>
          </MotionWrapper>
        )}

        {/* Hasil tidak ditemukan */}
        {formData.found === false && (
          <MotionWrapper delay={400}>
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-white/50 max-w-5xl mx-auto mt-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-full mb-4">
                  <AlertCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Rute Belum Tersedia
                </h3>
                <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
                  Rute atau kombinasi kendaraan & layanan ini belum ada di
                  sistem harga kami.
                </p>
                <p className="text-gray-600 mb-6">
                  Silakan hubungi kami untuk pengecekan manual atau coba pilih
                  rute lain.
                </p>
                <button
                  onClick={resetResultOnly}
                  className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Coba Rute Lain
                </button>
              </div>
            </div>
          </MotionWrapper>
        )}
      </div>
    </div>
  );
}

export default QuickBooking;
