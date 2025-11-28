// src/admin/pages/kelolaharga/hargaEditPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import Button from "../../components/Elements/buttonAdmin";
import Alert from "../../components/Elements/alertAdmin";
import orderPriceAdminApi from "../../../api/admin/orderPriceAdminApi";

const emptyForm = {
  id: null,
  vehicle_type_id: "",
  service_type_id: "",
  origin_district_id: "", // ✅ UBAH pakai ID
  destination_district_id: "", // ✅ UBAH pakai ID
  base_price: "",
  is_active: true,
};

const HargaEditPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState(emptyForm);
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initialLoadDone, setInitialLoadDone] = useState(false);

  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loadingMaster, setLoadingMaster] = useState(false);

  const showAlert = (type, message) => setAlert({ type, message });
  const closeAlert = () => setAlert(null);

  const fetchMaster = async () => {
    try {
      setLoadingMaster(true);
      const [v, s, d] = await Promise.all([
        orderPriceAdminApi.getVehicleTypes(),
        orderPriceAdminApi.getServiceTypes(),
        orderPriceAdminApi.getDistricts(),
      ]);
      if (v.data?.success) setVehicleTypes(v.data.data || []);
      if (s.data?.success) setServiceTypes(s.data.data || []);
      if (d.data?.success) setDistricts(d.data.data || []);
    } catch (err) {
      console.error("Gagal memuat master:", err);
      showAlert("error", "Gagal memuat data master.");
    } finally {
      setLoadingMaster(false);
    }
  };

  const fetchDetail = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const res = await orderPriceAdminApi.getById(id);

      if (res.data?.success && res.data.data) {
        const row = res.data.data;

        // ✅ AMBIL DARI FIELD *_ID
        setForm({
          id: row.id,
          vehicle_type_id: String(row.vehicle_type_id || ""),
          service_type_id: String(row.service_type_id || ""),
          origin_district_id: String(row.origin_district_id || ""),
          destination_district_id: String(row.destination_district_id || ""),
          base_price: String(row.base_price || ""),
          is_active: Boolean(row.is_active),
        });

        setInitialLoadDone(true);
      } else {
        showAlert("error", "Data harga tidak ditemukan.");
      }
    } catch (err) {
      console.error("Gagal memuat detail:", err);
      showAlert("error", "Terjadi kesalahan saat memuat data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaster();
  }, []);

  useEffect(() => {
    if (
      vehicleTypes.length > 0 &&
      serviceTypes.length > 0 &&
      districts.length > 0 &&
      !initialLoadDone
    ) {
      fetchDetail();
    }
  }, [vehicleTypes, serviceTypes, districts, initialLoadDone]);

  const handleFormChange = (field) => (e) => {
    if (field === "is_active") {
      setForm((prev) => ({ ...prev, [field]: e.target.checked }));
      return;
    }

    // ✅ Format khusus untuk base_price
    if (field === "base_price") {
      const rawValue = e.target.value.replace(/\./g, ""); // hapus titik
      if (rawValue === "" || /^\d+$/.test(rawValue)) {
        setForm((prev) => ({ ...prev, [field]: rawValue }));
      }
      return;
    }

    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  // ✅ Fungsi untuk format tampilan dengan titik
  const formatCurrency = (value) => {
    if (!value) return "";
    return Number(value).toLocaleString("id-ID");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.vehicle_type_id ||
      !form.service_type_id ||
      !form.origin_district_id ||
      !form.destination_district_id ||
      !form.base_price
    ) {
      showAlert("warning", "Mohon lengkapi semua field wajib.");
      return;
    }

    try {
      setLoading(true);

      // ✅ JANGAN kirim field 'id' di body
      const updateData = {
        vehicle_type_id: Number(form.vehicle_type_id),
        service_type_id: Number(form.service_type_id),
        origin_district_id: Number(form.origin_district_id),
        destination_district_id: Number(form.destination_district_id),
        base_price: Number(form.base_price),
        is_active: form.is_active,
        // ❌ JANGAN kirim: id: form.id
      };

      await orderPriceAdminApi.update(form.id, updateData);
      showAlert("success", "Data harga berhasil diperbarui.");
      setTimeout(() => navigate("/admin/harga"), 3200);
    } catch (err) {
      console.error("Gagal update:", err);
      console.error("Error response:", err.response?.data); // ✅ lihat detail error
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
          duration={3000} // 
        />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-3xl font-bold text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Edit Harga Pengiriman
          </h1>
          <p
            className="text-gray-500 mt-1 font-medium"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Ubah data rute, jenis kendaraan, layanan, dan harga dasar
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
            {loading && !initialLoadDone
              ? "Memuat data..."
              : "Perbarui form di bawah untuk mengubah konfigurasi harga"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-5">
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
                  onChange={handleFormChange("vehicle_type_id")}
                  className="w-full px-4 py-3 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  required
                  disabled={loadingMaster || (loading && !initialLoadDone)}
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
                  onChange={handleFormChange("service_type_id")}
                  className="w-full px-4 py-3 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  required
                  disabled={loadingMaster || (loading && !initialLoadDone)}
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

              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Kabupaten Asal <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.origin_district_id}
                  onChange={handleFormChange("origin_district_id")}
                  className="w-full px-4 py-3 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  required
                  disabled={loadingMaster || (loading && !initialLoadDone)}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <option value="">Pilih kabupaten asal</option>
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Kabupaten Tujuan <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.destination_district_id}
                  onChange={handleFormChange("destination_district_id")}
                  className="w-full px-4 py-3 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  required
                  disabled={loadingMaster || (loading && !initialLoadDone)}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <option value="">Pilih kabupaten tujuan</option>
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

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
                onChange={handleFormChange("base_price")}
                className="w-full px-4 py-3 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                required
                placeholder="Contoh: 150.000"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              />
              <p className="text-xs text-gray-500 mt-1.5">
                Nilai angka: Rp {formatCurrency(form.base_price) || "0"}
              </p>
            </div>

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
                  onChange={handleFormChange("is_active")}
                  disabled={loading && !initialLoadDone}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <Button
                type="button"
                variant="secondary"
                size="md"
                className="rounded-xl px-6"
                onClick={() => navigate("/admin/harga")}
                disabled={loading && !initialLoadDone}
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
                {loading ? "Menyimpan..." : "Simpan Perubahan"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HargaEditPage;
