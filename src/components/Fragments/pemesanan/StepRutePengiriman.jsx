// src/components/Fragments/pemesanan/StepRutePengiriman.jsx
import React, { useState, useEffect, useRef } from "react";
import { Search, X, MapPin, ChevronDown } from "lucide-react";
import wilayahApi from "../../../api/landing/wilayahApi";

// Komponen Searchable Select - Balanced Version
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

  const selectedOption = options.find((opt) => String(opt.id) === String(value));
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
    orange: {
      ring: "ring-orange-200",
      border: "border-orange-500",
      bg: "bg-orange-50",
      text: "text-orange-700",
      hover: "hover:bg-orange-50",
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
      target: { value: "", options: [{ selectedIndex: 0, text: "" }], selectedIndex: 0 },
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
          ${disabled || loading 
            ? "border-gray-200 bg-gray-50 cursor-not-allowed opacity-60" 
            : isOpen 
              ? `${colors.border} ring-4 ${colors.ring} bg-white shadow-lg`
              : "border-gray-300 bg-white hover:border-gray-400 hover:shadow-md"
          }
        `}
      >
        <span className={`flex items-center gap-2 ${selectedOption ? "text-gray-800 font-medium" : "text-gray-400"}`}>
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
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} 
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
                <p className="text-sm text-gray-500">Tidak ada data ditemukan</p>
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
                    ${String(value) === String(option.id) 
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

const StepRutePengiriman = ({
  formData,
  setFormData,
  setKabupatenAsalName,
  setKabupatenTujuanName,
  setAlamatAsal,
  setAlamatTujuan,
}) => {
  const [provinsiList, setProvinsiList] = useState([]);
  const [kabupatenAsalList, setKabupatenAsalList] = useState([]);
  const [kabupatenTujuanList, setKabupatenTujuanList] = useState([]);
  const [kecamatanAsal, setKecamatanAsal] = useState([]);
  const [kecamatanTujuan, setKecamatanTujuan] = useState([]);
  const [kelurahanAsal, setKelurahanAsal] = useState([]);
  const [kelurahanTujuan, setKelurahanTujuan] = useState([]);

  const [loading, setLoading] = useState({
    prov: false,
    kabAsal: false,
    kabTujuan: false,
    kecAsal: false,
    kecTujuan: false,
    kelAsal: false,
    kelTujuan: false,
  });

  const buildAddress = ({ kel, kec, kab, prov }) =>
    [kel, kec, kab, prov].filter(Boolean).join(", ");

  // === LOAD PROVINSI ===
  useEffect(() => {
    const fetchProv = async () => {
      setLoading((prev) => ({ ...prev, prov: true }));
      try {
        const res = await wilayahApi.getProvinsi();
        if (res.data?.success) setProvinsiList(res.data.data);
      } catch (err) {
        console.error("Gagal load provinsi:", err);
      } finally {
        setLoading((prev) => ({ ...prev, prov: false }));
      }
    };
    fetchProv();
  }, []);

  // === LOAD KABUPATEN ASAL ===
  useEffect(() => {
    if (!formData.provinsi_asal_id) {
      setKabupatenAsalList([]);
      setKecamatanAsal([]);
      setKelurahanAsal([]);
      setFormData((prev) => ({
        ...prev,
        kabupaten_asal_id: "",
        kecamatan_asal_id: "",
        kelurahan_asal_id: "",
      }));
      return;
    }

    const load = async () => {
      setLoading((prev) => ({ ...prev, kabAsal: true }));
      try {
        const res = await wilayahApi.getKabupaten(formData.provinsi_asal_id);
        if (res.data?.success) setKabupatenAsalList(res.data.data);
      } catch (err) {
        console.error("Gagal load kabupaten asal:", err);
      } finally {
        setLoading((prev) => ({ ...prev, kabAsal: false }));
      }
    };
    load();
  }, [formData.provinsi_asal_id, setFormData]);

  // === LOAD KABUPATEN TUJUAN ===
  useEffect(() => {
    if (!formData.provinsi_tujuan_id) {
      setKabupatenTujuanList([]);
      setKecamatanTujuan([]);
      setKelurahanTujuan([]);
      setFormData((prev) => ({
        ...prev,
        kabupaten_tujuan_id: "",
        kecamatan_tujuan_id: "",
        kelurahan_tujuan_id: "",
      }));
      return;
    }

    const load = async () => {
      setLoading((prev) => ({ ...prev, kabTujuan: true }));
      try {
        const res = await wilayahApi.getKabupaten(formData.provinsi_tujuan_id);
        if (res.data?.success) setKabupatenTujuanList(res.data.data);
      } catch (err) {
        console.error("Gagal load kabupaten tujuan:", err);
      } finally {
        setLoading((prev) => ({ ...prev, kabTujuan: false }));
      }
    };
    load();
  }, [formData.provinsi_tujuan_id, setFormData]);

  // === LOAD KECAMATAN ASAL ===
  useEffect(() => {
    if (!formData.kabupaten_asal_id) {
      setKecamatanAsal([]);
      setKelurahanAsal([]);
      setFormData((prev) => ({
        ...prev,
        kecamatan_asal_id: "",
        kelurahan_asal_id: "",
      }));
      return;
    }

    const load = async () => {
      setLoading((prev) => ({ ...prev, kecAsal: true }));
      try {
        const res = await wilayahApi.getKecamatanByKabupaten(formData.kabupaten_asal_id);
        if (res.data?.success) setKecamatanAsal(res.data.data);
      } catch (err) {
        console.error("Gagal load kecamatan asal:", err);
      } finally {
        setLoading((prev) => ({ ...prev, kecAsal: false }));
      }
    };
    load();
  }, [formData.kabupaten_asal_id, setFormData]);

  // === LOAD KECAMATAN TUJUAN ===
  useEffect(() => {
    if (!formData.kabupaten_tujuan_id) {
      setKecamatanTujuan([]);
      setKelurahanTujuan([]);
      setFormData((prev) => ({
        ...prev,
        kecamatan_tujuan_id: "",
        kelurahan_tujuan_id: "",
      }));
      return;
    }

    const load = async () => {
      setLoading((prev) => ({ ...prev, kecTujuan: true }));
      try {
        const res = await wilayahApi.getKecamatanByKabupaten(formData.kabupaten_tujuan_id);
        if (res.data?.success) setKecamatanTujuan(res.data.data);
      } catch (err) {
        console.error("Gagal load kecamatan tujuan:", err);
      } finally {
        setLoading((prev) => ({ ...prev, kecTujuan: false }));
      }
    };
    load();
  }, [formData.kabupaten_tujuan_id, setFormData]);

  // === LOAD KELURAHAN ASAL ===
  useEffect(() => {
    if (!formData.kecamatan_asal_id) {
      setKelurahanAsal([]);
      setFormData((prev) => ({ ...prev, kelurahan_asal_id: "" }));
      return;
    }

    const load = async () => {
      setLoading((prev) => ({ ...prev, kelAsal: true }));
      try {
        const res = await wilayahApi.getKelurahanByKecamatan(formData.kecamatan_asal_id);
        if (res.data?.success) setKelurahanAsal(res.data.data);
      } catch (err) {
        console.error("Gagal load kelurahan asal:", err);
      } finally {
        setLoading((prev) => ({ ...prev, kelAsal: false }));
      }
    };
    load();
  }, [formData.kecamatan_asal_id, setFormData]);

  // === LOAD KELURAHAN TUJUAN ===
  useEffect(() => {
    if (!formData.kecamatan_tujuan_id) {
      setKelurahanTujuan([]);
      setFormData((prev) => ({ ...prev, kelurahan_tujuan_id: "" }));
      return;
    }

    const load = async () => {
      setLoading((prev) => ({ ...prev, kelTujuan: true }));
      try {
        const res = await wilayahApi.getKelurahanByKecamatan(formData.kecamatan_tujuan_id);
        if (res.data?.success) setKelurahanTujuan(res.data.data);
      } catch (err) {
        console.error("Gagal load kelurahan tujuan:", err);
      } finally {
        setLoading((prev) => ({ ...prev, kelTujuan: false }));
      }
    };
    load();
  }, [formData.kecamatan_tujuan_id, setFormData]);

  // === HANDLERS ===
  const handleProvinsiAsalChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      provinsi_asal_id: e.target.value,
      kabupaten_asal_id: "",
      kecamatan_asal_id: "",
      kelurahan_asal_id: "",
    }));
    setAlamatAsal("");
  };

  const handleProvinsiTujuanChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      provinsi_tujuan_id: e.target.value,
      kabupaten_tujuan_id: "",
      kecamatan_tujuan_id: "",
      kelurahan_tujuan_id: "",
    }));
    setAlamatTujuan("");
  };

  const handleKabupatenAsalChange = (e) => {
    const id = e.target.value;
    const selectedText = e.target.options[e.target.selectedIndex]?.text || "";
    setKabupatenAsalName(selectedText);
    setFormData((prev) => ({
      ...prev,
      kabupaten_asal_id: id,
      kecamatan_asal_id: "",
      kelurahan_asal_id: "",
    }));
    setAlamatAsal("");
  };

  const handleKabupatenTujuanChange = (e) => {
    const id = e.target.value;
    const selectedText = e.target.options[e.target.selectedIndex]?.text || "";
    setKabupatenTujuanName(selectedText);
    setFormData((prev) => ({
      ...prev,
      kabupaten_tujuan_id: id,
      kecamatan_tujuan_id: "",
      kelurahan_tujuan_id: "",
    }));
    setAlamatTujuan("");
  };

  const handleKecamatanAsalChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      kecamatan_asal_id: e.target.value,
      kelurahan_asal_id: "",
    }));
    setAlamatAsal("");
  };

  const handleKecamatanTujuanChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      kecamatan_tujuan_id: e.target.value,
      kelurahan_tujuan_id: "",
    }));
    setAlamatTujuan("");
  };

  const handleKelurahanAsalChange = (e) => {
    const kelId = e.target.value;
    const kel = kelurahanAsal.find((k) => String(k.id) === String(kelId));
    const kec = kecamatanAsal.find((k) => String(k.id) === String(formData.kecamatan_asal_id));
    const kab = kabupatenAsalList.find((k) => String(k.id) === String(formData.kabupaten_asal_id));
    const prov = provinsiList.find((p) => String(p.id) === String(formData.provinsi_asal_id));

    setAlamatAsal(buildAddress({ kel: kel?.name, kec: kec?.name, kab: kab?.name, prov: prov?.name }));
    setFormData((prev) => ({ ...prev, kelurahan_asal_id: kelId }));
  };

  const handleKelurahanTujuanChange = (e) => {
    const kelId = e.target.value;
    const kel = kelurahanTujuan.find((k) => String(k.id) === String(kelId));
    const kec = kecamatanTujuan.find((k) => String(k.id) === String(formData.kecamatan_tujuan_id));
    const kab = kabupatenTujuanList.find((k) => String(k.id) === String(formData.kabupaten_tujuan_id));
    const prov = provinsiList.find((p) => String(p.id) === String(formData.provinsi_tujuan_id));

    setAlamatTujuan(buildAddress({ kel: kel?.name, kec: kec?.name, kab: kab?.name, prov: prov?.name }));
    setFormData((prev) => ({ ...prev, kelurahan_tujuan_id: kelId }));
  };

  return (
    <div className="relative bg-gradient-to-br from-white to-gray-50 p-8 lg:p-10 rounded-2xl shadow-xl border border-gray-200">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
      }} />

      {/* Header */}
      <div className="relative text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl shadow-lg">
          <MapPin className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-3xl font-bold text-gray-800 mb-2">Pilih Rute Pengiriman</h3>
        <p className="text-gray-600">Tentukan lokasi asal dan tujuan pengiriman kendaraan Anda</p>
      </div>

      {/* Form Grid */}
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ASAL */}
        <div className="p-6 bg-gradient-to-br from-orange-50/50 to-amber-50/50 rounded-xl border-2 border-orange-200/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center shadow-sm">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-orange-900 text-lg">Lokasi Asal</h4>
              <p className="text-xs text-orange-700/70">Titik penjemputan</p>
            </div>
          </div>
          <div className="space-y-4">
            <SearchableSelect
              label="Provinsi"
              value={formData.provinsi_asal_id}
              onChange={handleProvinsiAsalChange}
              options={provinsiList}
              loading={loading.prov}
              placeholder="Pilih provinsi asal"
              accentColor="orange"
            />
            <SearchableSelect
              label="Kabupaten/Kota"
              value={formData.kabupaten_asal_id}
              onChange={handleKabupatenAsalChange}
              options={kabupatenAsalList}
              loading={loading.kabAsal}
              disabled={!formData.provinsi_asal_id}
              placeholder="Pilih kabupaten/kota"
              accentColor="orange"
            />
            <SearchableSelect
              label="Kecamatan"
              value={formData.kecamatan_asal_id}
              onChange={handleKecamatanAsalChange}
              options={kecamatanAsal}
              loading={loading.kecAsal}
              disabled={!formData.kabupaten_asal_id}
              placeholder="Pilih kecamatan"
              accentColor="orange"
            />
            <SearchableSelect
              label="Kelurahan"
              value={formData.kelurahan_asal_id}
              onChange={handleKelurahanAsalChange}
              options={kelurahanAsal}
              loading={loading.kelAsal}
              disabled={!formData.kecamatan_asal_id}
              placeholder="Pilih kelurahan"
              accentColor="orange"
            />
          </div>
        </div>

        {/* TUJUAN */}
        <div className="p-6 bg-gradient-to-br from-green-50/50 to-emerald-50/50 rounded-xl border-2 border-green-200/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-lg flex items-center justify-center shadow-sm">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-green-900 text-lg">Lokasi Tujuan</h4>
              <p className="text-xs text-green-700/70">Titik pengantaran</p>
            </div>
          </div>
          <div className="space-y-4">
            <SearchableSelect
              label="Provinsi"
              value={formData.provinsi_tujuan_id}
              onChange={handleProvinsiTujuanChange}
              options={provinsiList}
              loading={loading.prov}
              placeholder="Pilih provinsi tujuan"
              accentColor="green"
            />
            <SearchableSelect
              label="Kabupaten/Kota"
              value={formData.kabupaten_tujuan_id}
              onChange={handleKabupatenTujuanChange}
              options={kabupatenTujuanList}
              loading={loading.kabTujuan}
              disabled={!formData.provinsi_tujuan_id}
              placeholder="Pilih kabupaten/kota"
              accentColor="green"
            />
            <SearchableSelect
              label="Kecamatan"
              value={formData.kecamatan_tujuan_id}
              onChange={handleKecamatanTujuanChange}
              options={kecamatanTujuan}
              loading={loading.kecTujuan}
              disabled={!formData.kabupaten_tujuan_id}
              placeholder="Pilih kecamatan"
              accentColor="green"
            />
            <SearchableSelect
              label="Kelurahan"
              value={formData.kelurahan_tujuan_id}
              onChange={handleKelurahanTujuanChange}
              options={kelurahanTujuan}
              loading={loading.kelTujuan}
              disabled={!formData.kecamatan_tujuan_id}
              placeholder="Pilih kelurahan"
              accentColor="green"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepRutePengiriman;
