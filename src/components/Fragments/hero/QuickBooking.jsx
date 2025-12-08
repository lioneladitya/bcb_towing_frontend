import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Package,
  Shield,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Truck,
  Search,
  Info,
  X,
  ChevronDown,
} from "lucide-react";
import BackgroundBlob from "../../Elements/Background/BackgroundBlob";
import wilayahApi from "../../../api/landing/wilayahApi";
import vehicleTypeApi from "../../../api/landing/vehicleTypeApi";
import serviceTypeApi from "../../../api/landing/serviceTypeApi";
import orderPriceApi from "../../../api/landing/orderPriceApi";

// Komponen Icon WhatsApp Real
const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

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

// Komponen SearchableSelect
const SearchableSelect = ({
  label,
  value,
  onChange,
  options,
  loading,
  disabled,
  placeholder,
  accentColor = "cyan",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  const selectedOption = options.find(
    (opt) => String(opt.id) === String(value)
  );
  const filteredOptions = options.filter((opt) =>
    opt.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const colorStyles = {
    cyan: {
      ring: "ring-cyan-200",
      border: "border-cyan-500",
      bg: "bg-cyan-50",
      text: "text-cyan-700",
      hover: "hover:bg-cyan-50",
    },
    blue: {
      ring: "ring-blue-200",
      border: "border-blue-500",
      bg: "bg-blue-50",
      text: "text-blue-700",
      hover: "hover:bg-blue-50",
    },
    green: {
      ring: "ring-green-200",
      border: "border-green-500",
      bg: "bg-green-50",
      text: "text-green-700",
      hover: "hover:bg-green-50",
    },
  };

  const colors = colorStyles[accentColor];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    const syntheticEvent = {
      target: {
        value: String(option.id),
        options: [{ selectedIndex: 0, text: option.name }],
        selectedIndex: 0,
      },
    };
    onChange(syntheticEvent);
    setIsOpen(false);
    setSearchTerm("");
  };

  const handleClear = (e) => {
    e.stopPropagation();
    const syntheticEvent = {
      target: {
        value: "",
        options: [{ selectedIndex: 0, text: "" }],
        selectedIndex: 0,
      },
    };
    onChange(syntheticEvent);
  };

  return (
    <div ref={dropdownRef} className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <button
        type="button"
        onClick={() => !disabled && !loading && setIsOpen(!isOpen)}
        disabled={disabled || loading}
        className={`
          w-full px-4 py-3 rounded-xl border-2 
          flex items-center justify-between
          transition-all duration-200 text-left
          ${
            disabled || loading
              ? "border-gray-200 bg-gray-50 cursor-not-allowed opacity-60"
              : isOpen
              ? `${colors.border} ring-4 ${colors.ring} bg-white shadow-lg`
              : "border-gray-300 bg-white hover:border-gray-400 hover:shadow-md"
          }
        `}
      >
        <span
          className={`flex items-center gap-2 ${
            selectedOption ? "text-gray-800 font-medium" : "text-gray-400"
          }`}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-gray-300 border-t-cyan-500 rounded-full animate-spin" />
              Memuat...
            </>
          ) : selectedOption ? (
            <>
              <MapPin className={`w-4 h-4 ${colors.text}`} />
              {selectedOption.name}
            </>
          ) : (
            placeholder
          )}
        </span>
        <div className="flex items-center gap-1">
          {selectedOption && !disabled && !loading && (
            <span
              onClick={handleClear}
              className="p-1 hover:bg-red-50 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-gray-400 hover:text-red-500" />
            </span>
          )}
          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {isOpen && !disabled && !loading && (
        <div className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-2xl overflow-hidden">
          {/* Search Input */}
          <div className="p-3 bg-gray-50/80 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Ketik untuk mencari..."
                className="w-full pl-9 pr-3 py-2 text-sm border-2 border-gray-200 rounded-lg focus:outline-none focus:border-cyan-400 transition-colors"
                autoFocus
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>

          {/* Options List */}
          <div className="max-h-64 overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <Search className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">
                  Tidak ada data ditemukan
                </p>
              </div>
            ) : (
              filteredOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelect(option)}
                  className={`
                    w-full text-left px-4 py-3 text-sm transition-colors
                    flex items-center gap-2
                    ${
                      String(value) === String(option.id)
                        ? `${colors.bg} ${colors.text} font-semibold border-l-4 ${colors.border}`
                        : `text-gray-700 ${colors.hover} border-l-4 border-transparent`
                    }
                  `}
                >
                  <MapPin className="w-3.5 h-3.5 opacity-50" />
                  {option.name}
                </button>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-3 py-2 bg-gray-50 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500">
              {filteredOptions.length} lokasi tersedia
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

function QuickBooking() {
  const [formData, setFormData] = useState({
    provinsi_asal_id: "",
    kabupaten_asal_id: "",
    provinsi_tujuan_id: "",
    kabupaten_tujuan_id: "",
    jenis_kendaraan: "",
    jenis_pengiriman: "",
    asuransi: "",
    harga_kendaraan: "",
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

  const [loading, setLoading] = useState({
    prov: false,
    kabAsal: false,
    kabTujuan: false,
    harga: false,
  });

  // Load master: provinsi, vehicle type, service type, harga aktif
  useEffect(() => {
    const loadMasters = async () => {
      setLoading((prev) => ({ ...prev, prov: true }));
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
      } finally {
        setLoading((prev) => ({ ...prev, prov: false }));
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
      setLoading((prev) => ({ ...prev, kabAsal: true }));
      try {
        const res = await wilayahApi.getKabupaten(formData.provinsi_asal_id);
        if (res.data?.success) setKabupatenAsalList(res.data.data || []);
      } catch (e) {
        console.error("Gagal load kabupaten asal:", e);
      } finally {
        setLoading((prev) => ({ ...prev, kabAsal: false }));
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
      setLoading((prev) => ({ ...prev, kabTujuan: true }));
      try {
        const res = await wilayahApi.getKabupaten(formData.provinsi_tujuan_id);
        if (res.data?.success) setKabupatenTujuanList(res.data.data || []);
      } catch (e) {
        console.error("Gagal load kabupaten tujuan:", e);
      } finally {
        setLoading((prev) => ({ ...prev, kabTujuan: false }));
      }
    };
    loadKabTujuan();
  }, [formData.provinsi_tujuan_id]);

  // Hitung harga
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

    setLoading((prev) => ({ ...prev, harga: true }));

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

    setLoading((prev) => ({ ...prev, harga: false }));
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

  const handleHargaKendaraanChange = (e) => {
    const raw = e.target.value;
    const numeric = raw.replace(/\D/g, "");
    setFormData((prev) => ({
      ...prev,
      harga_kendaraan: numeric,
      found: null,
    }));
  };

  const handleBuatPesanan = () => {
    localStorage.setItem(
      "quickBookingData",
      JSON.stringify({ ...formData, matchedPrice })
    );
    window.location.href = "/pemesanan";
  };

  // Fungsi WhatsApp untuk rute ditemukan
  const handleWhatsApp = () => {
    if (!matchedPrice) return;

    const vt = vehicleTypes.find(
      (v) => String(v.id) === String(formData.jenis_kendaraan)
    );
    const st = serviceTypes.find(
      (s) => String(s.id) === String(formData.jenis_pengiriman)
    );
    const kabAsal = kabupatenAsalList.find(
      (k) => String(k.id) === String(formData.kabupaten_asal_id)
    );
    const kabTujuan = kabupatenTujuanList.find(
      (k) => String(k.id) === String(formData.kabupaten_tujuan_id)
    );
    const provAsal = provinsiList.find(
      (p) => String(p.id) === String(formData.provinsi_asal_id)
    );
    const provTujuan = provinsiList.find(
      (p) => String(p.id) === String(formData.provinsi_tujuan_id)
    );

    let message = `Halo Admin! 👋\n\n`;
    message += `Saya ingin menanyakan layanan *Towing/Derek* dengan detail berikut:\n\n`;

    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `📍 *RUTE PERJALANAN*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `🔹 *Dari:* ${kabAsal?.name || "-"}, ${provAsal?.name || "-"}\n`;
    message += `🔹 *Ke:* ${kabTujuan?.name || "-"}, ${
      provTujuan?.name || "-"
    }\n\n`;

    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `🚗 *DETAIL LAYANAN*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `🔹 *Jenis Kendaraan:* ${vt?.name || "-"}\n`;
    message += `🔹 *Jenis Layanan:* ${st?.name || "-"}\n`;
    message += `🔹 *Asuransi:* ${
      formData.asuransi === "dengan" ? "Ya (0.2%)" : "Tidak"
    }\n`;

    if (formData.asuransi === "dengan" && formData.harga_kendaraan) {
      message += `🔹 *Harga Kendaraan (untuk perhitungan asuransi):* Rp ${Number(
        formData.harga_kendaraan
      ).toLocaleString("id-ID")}\n`;
    }

    message += `\n━━━━━━━━━━━━━━━━━━━\n`;
    message += `💰 *ESTIMASI BIAYA*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `*Rp ${formData.harga_final.toLocaleString("id-ID")}*\n\n`;

    message += `Mohon informasi lebih lanjut mengenai:\n`;
    message += `• Konfirmasi ketersediaan jadwal\n`;
    message += `• Proses pemesanan\n`;
    message += `• Metode pembayaran\n\n`;
    message += `Terima kasih! 🙏`;

    const baseUrl = "https://wa.me/6282183651773";
    const text = encodeURIComponent(message);
    window.open(`${baseUrl}?text=${text}`, "_blank");
  };

  // Fungsi WhatsApp untuk rute tidak ditemukan
  const handleWhatsAppNotFound = () => {
    const vt = vehicleTypes.find(
      (v) => String(v.id) === String(formData.jenis_kendaraan)
    );
    const st = serviceTypes.find(
      (s) => String(s.id) === String(formData.jenis_pengiriman)
    );
    const kabAsal = kabupatenAsalList.find(
      (k) => String(k.id) === String(formData.kabupaten_asal_id)
    );
    const kabTujuan = kabupatenTujuanList.find(
      (k) => String(k.id) === String(formData.kabupaten_tujuan_id)
    );
    const provAsal = provinsiList.find(
      (p) => String(p.id) === String(formData.provinsi_asal_id)
    );
    const provTujuan = provinsiList.find(
      (p) => String(p.id) === String(formData.provinsi_tujuan_id)
    );

    let message = `Halo Admin! 👋\n\n`;
    message += `Saya ingin menanyakan ketersediaan layanan *Towing/Derek* untuk rute yang *belum tersedia* di sistem.\n\n`;

    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `📍 *RUTE YANG DIINGINKAN*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `🔹 *Dari:* ${kabAsal?.name || "-"}, ${provAsal?.name || "-"}\n`;
    message += `🔹 *Ke:* ${kabTujuan?.name || "-"}, ${
      provTujuan?.name || "-"
    }\n\n`;

    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `🚗 *DETAIL LAYANAN*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `🔹 *Jenis Kendaraan:* ${vt?.name || "Belum dipilih"}\n`;
    message += `🔹 *Jenis Layanan:* ${st?.name || "Belum dipilih"}\n`;

    if (formData.asuransi) {
      message += `🔹 *Asuransi:* ${
        formData.asuransi === "dengan" ? "Ya (0.2%)" : "Tidak"
      }\n`;
    }

    if (formData.asuransi === "dengan" && formData.harga_kendaraan) {
      message += `🔹 *Harga Kendaraan (untuk perhitungan asuransi):* Rp ${Number(
        formData.harga_kendaraan
      ).toLocaleString("id-ID")}\n`;
    }

    message += `\n━━━━━━━━━━━━━━━━━━━\n`;
    message += `❓ *PERTANYAAN*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `• Apakah rute ini dapat dilayani?\n`;
    message += `• Berapa estimasi biaya untuk rute ini?\n`;
    message += `• Berapa lama estimasi waktu pengerjaan?\n`;
    message += `• Apa saja syarat dan ketentuannya?\n\n`;

    message += `Mohon informasi lebih lanjut. Terima kasih! 🙏`;

    const baseUrl = "https://wa.me/6282183651773";
    const text = encodeURIComponent(message);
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
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Truck className="w-4 h-4" />
              PEMESANAN CEPAT
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Cek <span className="text-blue-600">Estimasi Harga</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Gunakan pencarian untuk menemukan lokasi dengan cepat
            </p>
          </div>
        </MotionWrapper>

        {/* Info Banner */}
        <MotionWrapper delay={100}>
          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-xl p-4 mb-8 max-w-5xl mx-auto">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-blue-900 font-medium">
                  <strong>Tips:</strong> Klik dropdown dan ketik untuk mencari
                  lokasi dengan cepat
                </p>
              </div>
            </div>
          </div>
        </MotionWrapper>

        {/* Form */}
        <MotionWrapper delay={200}>
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-white/50 max-w-5xl mx-auto">
            {/* Grid Lokasi */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Lokasi Asal */}
              <div className="p-6 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 rounded-xl border-2 border-blue-200/50">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center shadow-sm">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 text-lg">
                      Lokasi Asal
                    </h4>
                    <p className="text-xs text-blue-700/70">
                      Titik penjemputan
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <SearchableSelect
                    label="Provinsi Asal"
                    value={formData.provinsi_asal_id}
                    onChange={handleChange("provinsi_asal_id")}
                    options={provinsiList}
                    loading={loading.prov}
                    placeholder="Pilih provinsi asal"
                    accentColor="cyan"
                  />
                  <SearchableSelect
                    label="Kabupaten/Kota Asal"
                    value={formData.kabupaten_asal_id}
                    onChange={handleChange("kabupaten_asal_id")}
                    options={kabupatenAsalList}
                    loading={loading.kabAsal}
                    disabled={!formData.provinsi_asal_id}
                    placeholder="Pilih kabupaten/kota asal"
                    accentColor="cyan"
                  />
                </div>
              </div>

              {/* Lokasi Tujuan */}
              <div className="p-6 bg-gradient-to-br from-green-50/50 to-emerald-50/50 rounded-xl border-2 border-green-200/50">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-lg flex items-center justify-center shadow-sm">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 text-lg">
                      Lokasi Tujuan
                    </h4>
                    <p className="text-xs text-green-700/70">
                      Titik pengantaran
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <SearchableSelect
                    label="Provinsi Tujuan"
                    value={formData.provinsi_tujuan_id}
                    onChange={handleChange("provinsi_tujuan_id")}
                    options={provinsiList}
                    loading={loading.prov}
                    placeholder="Pilih provinsi tujuan"
                    accentColor="green"
                  />
                  <SearchableSelect
                    label="Kabupaten/Kota Tujuan"
                    value={formData.kabupaten_tujuan_id}
                    onChange={handleChange("kabupaten_tujuan_id")}
                    options={kabupatenTujuanList}
                    loading={loading.kabTujuan}
                    disabled={!formData.provinsi_tujuan_id}
                    placeholder="Pilih kabupaten/kota tujuan"
                    accentColor="green"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 my-6"></div>

            {/* Detail Layanan */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-600" />
                Detail Layanan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Jenis Kendaraan
                  </label>
                  <select
                    value={formData.jenis_kendaraan}
                    onChange={handleChange("jenis_kendaraan")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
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
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Jenis Pengiriman
                  </label>
                  <select
                    value={formData.jenis_pengiriman}
                    onChange={handleChange("jenis_pengiriman")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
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
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Asuransi
                  </label>
                  <select
                    value={formData.asuransi}
                    onChange={handleChange("asuransi")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                  >
                    <option value="">Pilih asuransi...</option>
                    <option value="dengan">Dengan Asuransi (0.2%)</option>
                    <option value="tanpa">Tanpa Asuransi</option>
                  </select>
                </div>
              </div>

              {formData.asuransi === "dengan" && (
                <div className="mt-4">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Harga Kendaraan Anda (untuk perhitungan asuransi)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                      Rp
                    </span>
                    <input
                      type="text"
                      placeholder="0"
                      value={
                        formData.harga_kendaraan
                          ? Number(formData.harga_kendaraan).toLocaleString(
                              "id-ID"
                            )
                          : ""
                      }
                      onChange={handleHargaKendaraanChange}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Button cek harga */}
            <button
              onClick={handleCekHarga}
              disabled={!canCheck || loading.harga}
              className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all transform ${
                !canCheck || loading.harga
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:scale-[1.02] shadow-lg hover:shadow-xl"
              }`}
            >
              {loading.harga ? "⏳ Menghitung..." : "🔍 Cek Harga Sekarang"}
            </button>
          </div>
        </MotionWrapper>

        {/* Hasil ditemukan */}
        {formData.found === true && (
          <MotionWrapper delay={400}>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl shadow-xl p-8 border-2 border-green-200 max-w-5xl mx-auto mt-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-4 shadow-lg">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-4xl font-extrabold text-gray-900 mb-2">
                  Rp {formData.harga_final.toLocaleString("id-ID")}
                </h3>
                <p className="text-gray-700 font-medium">
                  Estimasi biaya untuk rute dan layanan yang Anda pilih
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleWhatsApp}
                  className="group relative flex-1 px-6 py-4 bg-[#25D366] text-white rounded-xl font-bold hover:bg-[#20BA5A] transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <WhatsAppIcon className="w-6 h-6 relative z-10 transform group-hover:scale-110 transition-transform" />
                  <span className="relative z-10">Chat via WhatsApp</span>
                </button>
                <button
                  onClick={handleBuatPesanan}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Truck className="w-5 h-5" />
                  Buat Pesanan
                </button>
                <button
                  onClick={resetResultOnly}
                  className="flex-1 px-6 py-4 bg-white text-blue-600 border-2 border-blue-500 rounded-xl font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  <AlertCircle className="w-5 h-5" />
                  Cari Rute Lain
                </button>
              </div>
            </div>
          </MotionWrapper>
        )}

        {/* Hasil tidak ditemukan */}
        {formData.found === false && (
          <MotionWrapper delay={400}>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl shadow-xl p-8 border-2 border-red-200 max-w-5xl mx-auto mt-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-400 to-red-600 rounded-full mb-4 shadow-lg">
                  <AlertCircle className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  Rute Belum Tersedia
                </h3>
                <p className="text-gray-700 mb-4 max-w-2xl mx-auto font-medium">
                  Maaf, kombinasi rute dan layanan yang Anda pilih belum
                  tersedia di sistem kami.
                </p>
                <p className="text-gray-600 mb-6">
                  Silakan hubungi Customer Service untuk informasi lebih lanjut
                  atau coba pilih rute lain.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleWhatsAppNotFound}
                    className="group relative px-8 py-4 bg-[#25D366] text-white rounded-xl font-bold hover:bg-[#20BA5A] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <WhatsAppIcon className="w-6 h-6 relative z-10 transform group-hover:scale-110 transition-transform" />
                    <span className="relative z-10">Tanya CS via WhatsApp</span>
                  </button>
                  <button
                    onClick={resetResultOnly}
                    className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Coba Rute Lain
                  </button>
                </div>
              </div>
            </div>
          </MotionWrapper>
        )}
      </div>
    </div>
  );
}

export default QuickBooking;
