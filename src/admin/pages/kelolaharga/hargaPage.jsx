// src/admin/pages/kelolaharga/hargaPage.jsx
import React, { useEffect, useState } from "react";
import { Truck, MapPin, DollarSign, Search, Filter, RefreshCcw, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DataTable from "../../components/Elements/dataTable";
import Button from "../../components/Elements/buttonAdmin";
import Alert from "../../components/Elements/alertAdmin";
import Badge from "../../components/Elements/badge";
import orderPriceAdminApi from "../../../api/admin/orderPriceAdminApi";

const HargaPage = () => {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loadingTable, setLoadingTable] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [targetDelete, setTargetDelete] = useState(null);
  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [alert, setAlert] = useState(null);
  
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const navigate = useNavigate();

  const showAlert = (type, message) => setAlert({ type, message });
  const closeAlert = () => setAlert(null);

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

  useEffect(() => {
    fetchData();
  }, []);

  // Filter
  useEffect(() => {
    let result = [...data];

    if (statusFilter === "active") {
      result = result.filter((d) => d.is_active);
    } else if (statusFilter === "inactive") {
      result = result.filter((d) => !d.is_active);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (d) =>
          (d.vehicle_type_name || "").toLowerCase().includes(q) ||
          (d.service_type_name || "").toLowerCase().includes(q) ||
          (d.origin_district || "").toLowerCase().includes(q) ||
          (d.destination_district || "").toLowerCase().includes(q)
      );
    }

    setFiltered(result);
    setPage(1);
  }, [data, statusFilter, search]);

  const openCreate = () => navigate("new");
  const openEdit = (row) => navigate(`${row.id}/edit`);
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

  const resetFilter = () => {
    setStatusFilter("all");
    setSearch("");
  };

  const columns = [
    {
      label: "No",
      key: "rowNumber",
      render: (row, index) => {
        const pageOffset = (page - 1) * itemsPerPage;
        return (
          <span className="font-bold text-gray-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            {pageOffset + index + 1}
          </span>
        );
      },
    },
    {
      label: "Jenis Kendaraan",
      key: "vehicle_type_name",
      render: (row) => (
        <div className="font-semibold text-gray-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          {row.vehicle_type_name || `ID: ${row.vehicle_type_id}`}
        </div>
      ),
    },
    {
      label: "Layanan",
      key: "service_type_name",
      render: (row) => (
        <div className="text-sm text-gray-700 font-medium" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          {row.service_type_name || `ID: ${row.service_type_id}`}
        </div>
      ),
    },
    {
      label: "Asal",
      key: "origin_district",
      render: (row) => (
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <MapPin className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
          <span className="font-medium" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            {row.origin_district || `ID: ${row.origin_district_id}`}
          </span>
        </div>
      ),
    },
    {
      label: "Tujuan",
      key: "destination_district",
      render: (row) => (
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <MapPin className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
          <span className="font-medium" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            {row.destination_district || `ID: ${row.destination_district_id}`}
          </span>
        </div>
      ),
    },
    {
      label: "Harga Dasar",
      key: "base_price",
      render: (row) => (
        <div className="font-bold text-gray-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          Rp {Number(row.base_price).toLocaleString("id-ID")}
        </div>
      ),
    },
    {
      label: "Status",
      key: "is_active",
      render: (row) => (
        <Badge variant={row.is_active ? "success" : "secondary"}>
          {row.is_active ? "Aktif" : "Nonaktif"}
        </Badge>
      ),
    },
  ];

  const totalAktif = data.filter((d) => d.is_active).length;
  const totalSemua = data.length;

  return (
    <div className="space-y-6">
      {/* Alert */}
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={closeAlert}
        />
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Kelola Harga Pengiriman
          </h1>
          <p className="text-gray-500 mt-1 font-medium" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Atur tarif berdasarkan rute, jenis kendaraan, dan jenis layanan
          </p>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center gap-3 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3">
          <DollarSign className="w-5 h-5 text-blue-600" />
          <div className="flex items-center gap-4">
            <div>
              <p className="text-xs text-gray-500 font-semibold" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Total
              </p>
              <p className="text-lg font-bold text-gray-900 tabular-nums" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                {loadingTable ? "-" : totalSemua}
              </p>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div>
              <p className="text-xs text-green-600 font-semibold" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Aktif
              </p>
              <p className="text-lg font-bold text-green-600 tabular-nums" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                {loadingTable ? "-" : totalAktif}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 font-semibold" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Nonaktif
              </p>
              <p className="text-lg font-bold text-gray-600 tabular-nums" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                {loadingTable ? "-" : totalSemua - totalAktif}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari kendaraan, layanan, atau lokasi..."
                className="w-full pl-11 pr-4 py-2.5 text-sm font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-wide mr-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              <Filter className="w-4 h-4 mr-1.5" />
              Filter
            </span>
            <button
              onClick={() => setStatusFilter("all")}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                statusFilter === "all"
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/30"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Semua
            </button>
            <button
              onClick={() => setStatusFilter("active")}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                statusFilter === "active"
                  ? "bg-green-500 text-white border-green-500 shadow-lg shadow-green-500/30"
                  : "bg-white text-green-700 border-green-200 hover:bg-green-50"
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Aktif
            </button>
            <button
              onClick={() => setStatusFilter("inactive")}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                statusFilter === "inactive"
                  ? "bg-gray-500 text-white border-gray-500 shadow-lg shadow-gray-500/30"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Nonaktif
            </button>

            <button
              onClick={resetFilter}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-xl border border-transparent hover:border-gray-200 transition-all ml-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Daftar Harga
              </h2>
              <p className="text-sm text-gray-500 mt-1 font-semibold" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                {loadingTable
                  ? "Memuat data..."
                  : `Menampilkan ${filtered.length} dari ${data.length} konfigurasi`}
              </p>
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={openCreate}
              className="rounded-xl shadow-md hover:shadow-lg px-4 py-2 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Harga
            </Button>
          </div>
        </div>

        <div className="p-6">
          <DataTable
            columns={columns}
            data={filtered}
            actions
            loading={loadingTable}
            striped
            sortable={false}
            searchable={false}
            pagination
            itemsPerPage={itemsPerPage}
            currentPage={page}
            onPageChange={setPage}
            onView={null}
            onEdit={openEdit}
            onDelete={openDeleteConfirm}
          />
        </div>
      </div>

      {/* Modal Hapus */}
      {isDeleteOpen && targetDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Hapus Data Harga?
              </h2>
              <p className="text-sm text-gray-600" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Data harga untuk rute{" "}
                <span className="font-bold">
                  {targetDelete.origin_district || targetDelete.origin_district_id}
                </span>{" "}
                →{" "}
                <span className="font-bold">
                  {targetDelete.destination_district || targetDelete.destination_district_id}
                </span>{" "}
                akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
            <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 rounded-b-2xl">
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
                Ya, Hapus
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HargaPage;
