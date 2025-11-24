// src/admin/pages/Harga/HargaPage.jsx
import React, { useEffect, useState } from "react";
import { Truck, MapPin, DollarSign } from "lucide-react";
import DataTable from "../components/Elements/dataTable";
import StatCard from "../components/Elements/statCard";
import Button from "../components/Elements/buttonAdmin";
import Alert from "../components/Elements/alertAdmin";
import orderPriceAdminApi from "../../api/admin/orderPriceAdminApi";

const emptyForm = {
  id: null,
  vehicle_type_id: "",
  service_type_id: "",
  origin_district_id: "",
  destination_district_id: "",
  base_price: "",
  is_active: true,
};

const HargaPage = () => {
  const [data, setData] = useState([]);
  const [loadingTable, setLoadingTable] = useState(false);

  const [form, setForm] = useState(emptyForm);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [targetDelete, setTargetDelete] = useState(null);

  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const [alert, setAlert] = useState(null);

  // master dropdown
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loadingMaster, setLoadingMaster] = useState(false);

  const showAlert = (type, message) => setAlert({ type, message });
  const closeAlert = () => setAlert(null);

  // ==== LOAD DATA ====
  const fetchData = async () => {
    try {
      setLoadingTable(true);
      const res = await orderPriceAdminApi.getAll();
      if (res.data?.success) setData(res.data.data || []);
    } catch (err) {
      console.error("Gagal memuat harga:", err);
      showAlert("error", "Gagal memuat data harga. Silakan coba lagi.");
    } finally {
      setLoadingTable(false);
    }
  };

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
      showAlert(
        "error",
        "Gagal memuat data master (kendaraan/layanan/kabupaten)."
      );
    } finally {
      setLoadingMaster(false);
    }
  };

  useEffect(() => {
    fetchData();
    fetchMaster();
  }, []);

  // ==== FORM HANDLER ====
  const openCreate = () => {
    setForm(emptyForm);
    setIsFormOpen(true);
  };

  const openEdit = (row) => {
    setForm({
      id: row.id,
      vehicle_type_id: row.vehicle_type_id,
      service_type_id: row.service_type_id,
      origin_district_id: row.origin_district_id,
      destination_district_id: row.destination_district_id,
      base_price: row.base_price,
      is_active: row.is_active,
    });
    setIsFormOpen(true);
  };

  const handleFormChange = (field) => (e) => {
    const value = field === "is_active" ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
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

      if (form.id) {
        await orderPriceAdminApi.update(form.id, form);
        showAlert("success", "Data harga berhasil diperbarui.");
      } else {
        await orderPriceAdminApi.create(form);
        showAlert("success", "Data harga baru berhasil ditambahkan.");
      }

      setIsFormOpen(false);
      await fetchData();
    } catch (err) {
      console.error("Gagal menyimpan harga:", err);
      showAlert("error", "Terjadi kesalahan saat menyimpan data.");
    }
  };

  // ==== DELETE ====
  const openDeleteConfirm = (row) => {
    setTargetDelete(row);
    setIsDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (!targetDelete) return;
    try {
      await orderPriceAdminApi.remove(targetDelete.id);
      showAlert("success", "Data harga berhasil dihapus.");
      setIsDeleteOpen(false);
      setTargetDelete(null);
      await fetchData();
    } catch (err) {
      console.error("Gagal menghapus:", err);
      showAlert("error", "Gagal menghapus data harga.");
    }
  };

  // ==== COLUMNS UNTUK DataTable ====
  const columns = [
    {
      label: "Jenis Kendaraan",
      key: "vehicle_type_name",
      render: (row) => row.vehicle_type_name || `ID: ${row.vehicle_type_id}`,
    },
    {
      label: "Layanan",
      key: "service_type_name",
      render: (row) => row.service_type_name || `ID: ${row.service_type_id}`,
    },
    {
      label: "Asal",
      key: "origin_district",
      render: (row) => row.origin_district || `ID: ${row.origin_district_id}`,
    },
    {
      label: "Tujuan",
      key: "destination_district",
      render: (row) =>
        row.destination_district || `ID: ${row.destination_district_id}`,
    },
    {
      label: "Harga Dasar",
      key: "base_price",
      render: (row) => (
        <span className="font-semibold text-slate-800">
          Rp {Number(row.base_price).toLocaleString("id-ID")}
        </span>
      ),
    },
    {
      label: "Status",
      key: "is_active",
      render: (row) => (
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
            row.is_active
              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
              : "bg-slate-50 text-slate-500 border border-slate-100"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
              row.is_active ? "bg-emerald-500" : "bg-slate-400"
            }`}
          />
          {row.is_active ? "Aktif" : "Nonaktif"}
        </span>
      ),
    },
  ];

  const totalAktif = data.filter((d) => d.is_active).length;
  const totalSemua = data.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-100">
      <div className="space-y-6">
        {/* ALERT */}
        {alert && (
          <div className="max-w-xl mb-2">
            <Alert
              type={alert.type}
              message={alert.message}
              onClose={closeAlert}
              autoDismiss
              duration={4000}
            />
          </div>
        )}

        {/* HEADER + STATS */}
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Kelola Harga Pengiriman
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Atur tarif berdasarkan rute, jenis kendaraan, dan jenis layanan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard
              icon={DollarSign}
              label="Total Konfigurasi Harga"
              value={totalSemua}
              trend="up"
              trendValue={5}
            />
            <StatCard
              icon={Truck}
              label="Harga Aktif"
              value={totalAktif}
              trend="up"
              trendValue={3}
              gradient="from-emerald-500 to-teal-500"
              bgGradient="from-emerald-50 to-teal-50"
            />
            <StatCard
              icon={MapPin}
              label="Rute Terdaftar"
              value={data.length}
              trend="up"
              trendValue={1}
              gradient="from-indigo-500 to-blue-500"
              bgGradient="from-indigo-50 to-blue-50"
            />
          </div>
        </div>

        {/* ACTION BAR */}
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs text-slate-500 font-medium">
            Gunakan tombol aksi di setiap baris untuk mengedit atau menghapus
            konfigurasi harga.
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={openCreate}
            className="rounded-xl shadow-md hover:shadow-lg"
          >
            + Tambah Harga
          </Button>
        </div>

        {/* TABLE */}
        <DataTable
          columns={columns}
          data={data}
          actions
          loading={loadingTable}
          striped
          sortable
          pagination
          itemsPerPage={itemsPerPage}
          currentPage={page}
          onPageChange={setPage}
          onView={null}
          onEdit={openEdit}
          onDelete={openDeleteConfirm}
        />
      </div>

      {/* MODAL FORM */}
      {isFormOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              {form.id ? "Edit Harga Pengiriman" : "Tambah Harga Pengiriman"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Jenis Kendaraan */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Jenis Kendaraan
                  </label>
                  <select
                    value={form.vehicle_type_id}
                    onChange={handleFormChange("vehicle_type_id")}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400"
                    required
                    disabled={loadingMaster}
                  >
                    <option value="">Pilih jenis kendaraan</option>
                    {vehicleTypes.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Jenis Layanan */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Jenis Layanan
                  </label>
                  <select
                    value={form.service_type_id}
                    onChange={handleFormChange("service_type_id")}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400"
                    required
                    disabled={loadingMaster}
                  >
                    <option value="">Pilih jenis layanan</option>
                    {serviceTypes.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Kab Asal */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Kab. Asal
                  </label>
                  <select
                    value={form.origin_district_id}
                    onChange={handleFormChange("origin_district_id")}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400"
                    required
                    disabled={loadingMaster}
                  >
                    <option value="">Pilih kabupaten asal</option>
                    {districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Kab Tujuan */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Kab. Tujuan
                  </label>
                  <select
                    value={form.destination_district_id}
                    onChange={handleFormChange("destination_district_id")}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400"
                    required
                    disabled={loadingMaster}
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

              {/* Harga */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  Harga Dasar (Rp)
                </label>
                <input
                  type="number"
                  value={form.base_price}
                  onChange={handleFormChange("base_price")}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400"
                  required
                  min={0}
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={handleFormChange("is_active")}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  Harga ini aktif
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  className="rounded-xl"
                  onClick={() => setIsFormOpen(false)}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="rounded-xl"
                >
                  {form.id ? "Simpan Perubahan" : "Tambah Harga"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL HAPUS */}
      {isDeleteOpen && targetDelete && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              Hapus Data Harga?
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              Data harga untuk rute{" "}
              <span className="font-semibold">
                {targetDelete.origin_district_name ||
                  targetDelete.origin_district_id}{" "}
                →{" "}
                {targetDelete.destination_district_name ||
                  targetDelete.destination_district_id}
              </span>{" "}
              akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end gap-3">
              <Button
                variant="secondary"
                size="md"
                className="rounded-xl"
                onClick={() => {
                  setIsDeleteOpen(false);
                  setTargetDelete(null);
                }}
              >
                Batal
              </Button>
              <Button
                variant="danger"
                size="md"
                className="rounded-xl"
                onClick={handleDelete}
              >
                Hapus
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HargaPage;
