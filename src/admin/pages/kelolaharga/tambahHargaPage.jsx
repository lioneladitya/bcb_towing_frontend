// src/admin/pages/kelolaharga/hargaCreatePage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Search, X } from "lucide-react";
import Button from "../../components/Elements/buttonAdmin";
import Alert from "../../components/Elements/alertAdmin";
import orderPriceAdminApi from "../../../api/admin/orderPriceAdminApi";

const emptyForm = {
  vehicle_type_id: "",
  service_type_id: "",
  origin_province_id: "",
  origin_district_id: "",
  destination_province_id: "",
  destination_district_id: "",
  base_price: "",
  is_active: true,
};

// Komponen Searchable Select
const SearchableSelect = ({ 
  value, 
  onChange, 
  options, 
  placeholder, 
  disabled,
  label,
  required 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownRef] = useState(React.createRef());

  const selectedOption = options.find(opt => opt.id === value);
  const filteredOptions = options.filter(opt => 
    opt.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
    onChange(option.id);
    setIsOpen(false);
    setSearchTerm("");
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onChange("");
    setSearchTerm("");
  };

  return (
    <div ref={dropdownRef} className="relative">
      <label className="block text-sm font-bold text-gray-700 mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <div
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`
          w-full px-4 py-3 text-sm font-medium rounded-xl border 
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white cursor-pointer hover:border-blue-300'}
          ${isOpen ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-gray-200'}
          transition-all flex items-center justify-between
        `}
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        <span className={selectedOption ? 'text-gray-900' : 'text-gray-400'}>
          {selectedOption ? selectedOption.name : placeholder}
        </span>
        <div className="flex items-center gap-1">
          {selectedOption && !disabled && (
            <button
              onClick={handleClear}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
          <Search className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      {isOpen && !disabled && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-xl max-h-64 overflow-hidden">
          {/* Search Input */}
          <div className="p-2 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                autoFocus
              />
            </div>
          </div>

          {/* Options List */}
          <div className="overflow-y-auto max-h-52 scrollbar-thin">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-500 text-center" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Tidak ada data
              </div>
            ) : (
              filteredOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option)}
                  className={`
                    w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 transition-colors
                    ${value === option.id ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'}
                  `}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {option.name}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const HargaCreatePage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [originDistricts, setOriginDistricts] = useState([]);
  const [destinationDistricts, setDestinationDistricts] = useState([]);
  const [loadingMaster, setLoadingMaster] = useState(false);

  const showAlert = (type, message) => setAlert({ type, message });
  const closeAlert = () => setAlert(null);

  // ✅ Fetch semua master data
  const fetchMaster = async () => {
    try {
      setLoadingMaster(true);
      const [v, s, p] = await Promise.all([
        orderPriceAdminApi.getVehicleTypes(),
        orderPriceAdminApi.getServiceTypes(),
        orderPriceAdminApi.getProvinces(),
      ]);
      if (v.data?.success) setVehicleTypes(v.data.data || []);
      if (s.data?.success) setServiceTypes(s.data.data || []);
      if (p.data?.success) setProvinces(p.data.data || []);
    } catch (err) {
      console.error("Gagal memuat master:", err);
      showAlert("error", "Gagal memuat data master.");
    } finally {
      setLoadingMaster(false);
    }
  };

  // ✅ Fetch districts saat provinsi dipilih
  const fetchDistrictsByProvince = async (provinceId, type) => {
    try {
      const res = await orderPriceAdminApi.getDistrictsByProvince(provinceId);
      if (res.data?.success) {
        if (type === "origin") {
          setOriginDistricts(res.data.data || []);
        } else {
          setDestinationDistricts(res.data.data || []);
        }
      }
    } catch (err) {
      console.error("Gagal memuat kabupaten:", err);
      showAlert("error", "Gagal memuat data kabupaten.");
    }
  };

  useEffect(() => {
    fetchMaster();
  }, []);

  // Auto-fetch districts saat origin province berubah
  useEffect(() => {
    if (form.origin_province_id) {
      fetchDistrictsByProvince(form.origin_province_id, "origin");
    } else {
      setOriginDistricts([]);
      setForm((prev) => ({ ...prev, origin_district_id: "" }));
    }
  }, [form.origin_province_id]);

  // Auto-fetch districts saat destination province berubah
  useEffect(() => {
    if (form.destination_province_id) {
      fetchDistrictsByProvince(form.destination_province_id, "destination");
    } else {
      setDestinationDistricts([]);
      setForm((prev) => ({ ...prev, destination_district_id: "" }));
    }
  }, [form.destination_province_id]);

  const handleFormChange = (field) => (value) => {
    if (field === "is_active") {
      setForm((prev) => ({ ...prev, [field]: value }));
      return;
    }

    if (field === "base_price") {
      const rawValue = String(value).replace(/\./g, "");
      if (rawValue === "" || /^\d+$/.test(rawValue)) {
        setForm((prev) => ({ ...prev, [field]: rawValue }));
      }
      return;
    }

    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const formatCurrency = (value) => {
    if (!value) return "";
    return Number(value).toLocaleString("id-ID");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validasi semua field wajib
    if (
      !form.vehicle_type_id ||
      !form.service_type_id ||
      !form.origin_province_id ||
      !form.origin_district_id ||
      !form.destination_province_id ||
      !form.destination_district_id ||
      !form.base_price
    ) {
      showAlert("warning", "Mohon lengkapi semua field wajib.");
      return;
    }

    try {
      setLoading(true);

      // ✅ Get province names untuk dikirim ke backend
      const originProvince = provinces.find(
        (p) => p.id === Number(form.origin_province_id)
      );
      const destinationProvince = provinces.find(
        (p) => p.id === Number(form.destination_province_id)
      );

      // ✅ Get district names
      const originDistrict = originDistricts.find(
        (d) => d.id === Number(form.origin_district_id)
      );
      const destinationDistrict = destinationDistricts.find(
        (d) => d.id === Number(form.destination_district_id)
      );

      const payload = {
        // ✅ ID fields
        vehicle_type_id: Number(form.vehicle_type_id),
        service_type_id: Number(form.service_type_id),
        origin_province_id: Number(form.origin_province_id),
        origin_district_id: Number(form.origin_district_id),
        destination_province_id: Number(form.destination_province_id),
        destination_district_id: Number(form.destination_district_id),

        // ✅ Name fields (untuk mudah dibaca di database)
        origin_province: originProvince?.name || "",
        origin_district: originDistrict?.name || "",
        destination_province: destinationProvince?.name || "",
        destination_district: destinationDistrict?.name || "",

        base_price: Number(form.base_price),
        is_active: form.is_active,
      };

      console.log("📤 Payload yang dikirim:", payload);

      await orderPriceAdminApi.create(payload);
      showAlert("success", "Data harga baru berhasil ditambahkan.");
      setTimeout(() => navigate("/admin/harga"), 3200);
    } catch (err) {
      console.error("Gagal menyimpan harga:", err);
      const errorMessage =
        err.response?.data?.message || "Terjadi kesalahan saat menyimpan data.";
      showAlert("error", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={closeAlert}
          autoDismiss={true}
          duration={3000}
        />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-3xl font-bold text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Tambah Harga Pengiriman
          </h1>
          <p
            className="text-gray-500 mt-1 font-medium"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Isi data rute, jenis kendaraan, layanan, dan harga dasar
          </p>
        </div>
        <Button
          variant="secondary"
          size="md"
          className="rounded-xl flex items-center gap-2"
          onClick={() => navigate("/admin/harga")}
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2
            className="text-xl font-bold text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Informasi Harga
          </h2>
          <p
            className="text-sm text-gray-500 mt-1 font-semibold"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Lengkapi form di bawah ini untuk menambah konfigurasi harga baru
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-5">
            {/* Jenis Kendaraan & Layanan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Jenis Kendaraan <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.vehicle_type_id}
                  onChange={(e) =>
                    handleFormChange("vehicle_type_id")(e.target.value)
                  }
                  className="w-full px-4 py-3 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  required
                  disabled={loadingMaster}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <option value="">Pilih jenis kendaraan</option>
                  {vehicleTypes.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Jenis Layanan <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.service_type_id}
                  onChange={(e) =>
                    handleFormChange("service_type_id")(e.target.value)
                  }
                  className="w-full px-4 py-3 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  required
                  disabled={loadingMaster}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <option value="">Pilih jenis layanan</option>
                  {serviceTypes.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Lokasi Asal */}
            <div className="space-y-4 p-4 bg-blue-50/50 rounded-xl border border-blue-100">
              <h3
                className="text-sm font-bold text-gray-900"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                📍 Lokasi Asal
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SearchableSelect
                  label="Provinsi Asal"
                  value={form.origin_province_id}
                  onChange={handleFormChange("origin_province_id")}
                  options={provinces}
                  placeholder="Pilih provinsi asal"
                  disabled={loadingMaster}
                  required
                />
                <SearchableSelect
                  label="Kabupaten Asal"
                  value={form.origin_district_id}
                  onChange={handleFormChange("origin_district_id")}
                  options={originDistricts}
                  placeholder="Pilih kabupaten asal"
                  disabled={!form.origin_province_id || loadingMaster}
                  required
                />
              </div>
            </div>

            {/* Lokasi Tujuan */}
            <div className="space-y-4 p-4 bg-green-50/50 rounded-xl border border-green-100">
              <h3
                className="text-sm font-bold text-gray-900"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                🎯 Lokasi Tujuan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SearchableSelect
                  label="Provinsi Tujuan"
                  value={form.destination_province_id}
                  onChange={handleFormChange("destination_province_id")}
                  options={provinces}
                  placeholder="Pilih provinsi tujuan"
                  disabled={loadingMaster}
                  required
                />
                <SearchableSelect
                  label="Kabupaten Tujuan"
                  value={form.destination_district_id}
                  onChange={handleFormChange("destination_district_id")}
                  options={destinationDistricts}
                  placeholder="Pilih kabupaten tujuan"
                  disabled={!form.destination_province_id || loadingMaster}
                  required
                />
              </div>
            </div>

            {/* Harga */}
            <div>
              <label
                className="block text-sm font-bold text-gray-700 mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Harga Dasar (Rp) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formatCurrency(form.base_price)}
                onChange={(e) => handleFormChange("base_price")(e.target.value)}
                className="w-full px-4 py-3 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                required
                placeholder="Contoh: 150.000"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              />
              <p className="text-xs text-gray-500 mt-1.5">
                Nilai angka: Rp {formatCurrency(form.base_price) || "0"}
              </p>
            </div>

            {/* Toggle Aktif */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div>
                <p
                  className="text-sm font-bold text-gray-900"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Aktifkan Harga
                </p>
                <p
                  className="text-xs text-gray-500 mt-0.5"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Harga ini akan langsung tersedia untuk customer
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) =>
                    handleFormChange("is_active")(e.target.checked)
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <Button
                type="button"
                variant="secondary"
                size="md"
                className="rounded-xl px-6"
                onClick={() => navigate("/admin/harga")}
              >
                Batal
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="rounded-xl px-6 flex items-center gap-2"
                disabled={loading}
              >
                <Save className="w-4 h-4" />
                {loading ? "Menyimpan..." : "Tambah Harga"}
              </Button>
            </div>
          </div>
        </form>
      </div>

      <style>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(156, 163, 175, 0.5);
          border-radius: 999px;
        }
      `}</style>
    </div>
  );
};

export default HargaCreatePage;
