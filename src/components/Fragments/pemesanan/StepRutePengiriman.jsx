// src/components/Fragments/pemesanan/StepRutePengiriman.jsx
import React, { useState, useEffect } from "react";
import wilayahApi from "../../../api/landing/wilayahApi";

const SelectField = ({
  label,
  value,
  onChange,
  options,
  loading,
  disabled,
  placeholder,
}) => (
  <div className="space-y-2">
    <label className="block text-sm font-semibold text-gray-700 tracking-wide">
      {label}
    </label>
    <div className="relative">
      <select
        value={value}
        onChange={onChange}
        disabled={disabled || loading}
        className={`w-full px-4 py-3.5 pr-10 text-gray-700 bg-white border-2 rounded-lg
          transition-all duration-200 appearance-none
          ${
            disabled || loading
              ? "border-gray-200 bg-gray-50 cursor-not-allowed opacity-60"
              : "border-gray-200 hover:border-cyan-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
          }
          focus:outline-none`}
      >
        <option value="" className="text-gray-400">
          {loading ? "Memuat..." : placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id} className="text-gray-700">
            {opt.name}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
        <svg
          className={`w-5 h-5 transition-colors ${
            disabled || loading ? "text-gray-400" : "text-cyan-500"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  </div>
);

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

  // helper: susun alamat satu baris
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
        const res = await wilayahApi.getKecamatanByKabupaten(
          formData.kabupaten_asal_id
        );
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
        const res = await wilayahApi.getKecamatanByKabupaten(
          formData.kabupaten_tujuan_id
        );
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
        const res = await wilayahApi.getKelurahanByKecamatan(
          formData.kecamatan_asal_id
        );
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
        const res = await wilayahApi.getKelurahanByKecamatan(
          formData.kecamatan_tujuan_id
        );
        if (res.data?.success) setKelurahanTujuan(res.data.data);
      } catch (err) {
        console.error("Gagal load kelurahan tujuan:", err);
      } finally {
        setLoading((prev) => ({ ...prev, kelTujuan: false }));
      }
    };
    load();
  }, [formData.kecamatan_tujuan_id, setFormData]);

  // === HANDLE CHANGE ===
  const handleProvinsiAsalChange = (e) => {
    const id = e.target.value;
    setFormData((prev) => ({
      ...prev,
      provinsi_asal_id: id,
      kabupaten_asal_id: "",
      kecamatan_asal_id: "",
      kelurahan_asal_id: "",
    }));
    setAlamatAsal("");
  };

  const handleProvinsiTujuanChange = (e) => {
    const id = e.target.value;
    setFormData((prev) => ({
      ...prev,
      provinsi_tujuan_id: id,
      kabupaten_tujuan_id: "",
      kecamatan_tujuan_id: "",
      kelurahan_tujuan_id: "",
    }));
    setAlamatTujuan("");
  };

  const handleKabupatenAsalChange = (e) => {
    const id = e.target.value;
    const selectedText = e.target.options[e.target.selectedIndex]?.text || "";

    console.log("Pilih kabupaten ASAL:", id, selectedText);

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

    console.log("Pilih kabupaten TUJUAN:", id, selectedText);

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
    const kec = kecamatanAsal.find(
      (k) => String(k.id) === String(formData.kecamatan_asal_id)
    );
    const kab = kabupatenAsalList.find(
      (k) => String(k.id) === String(formData.kabupaten_asal_id)
    );
    const prov = provinsiList.find(
      (p) => String(p.id) === String(formData.provinsi_asal_id)
    );

    const alamat = buildAddress({
      kel: kel?.name,
      kec: kec?.name,
      kab: kab?.name,
      prov: prov?.name,
    });

    console.log("Alamat ASAL:", alamat);

    setAlamatAsal(alamat);

    setFormData((prev) => ({ ...prev, kelurahan_asal_id: kelId }));
  };

  const handleKelurahanTujuanChange = (e) => {
    const kelId = e.target.value;

    const kel = kelurahanTujuan.find((k) => String(k.id) === String(kelId));
    const kec = kecamatanTujuan.find(
      (k) => String(k.id) === String(formData.kecamatan_tujuan_id)
    );
    const kab = kabupatenTujuanList.find(
      (k) => String(k.id) === String(formData.kabupaten_tujuan_id)
    );
    const prov = provinsiList.find(
      (p) => String(p.id) === String(formData.provinsi_tujuan_id)
    );

    const alamat = buildAddress({
      kel: kel?.name,
      kec: kec?.name,
      kab: kab?.name,
      prov: prov?.name,
    });

    console.log("Alamat TUJUAN:", alamat);

    setAlamatTujuan(alamat);

    setFormData((prev) => ({ ...prev, kelurahan_tujuan_id: kelId }));
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-8 lg:p-10 rounded-2xl shadow-lg border border-gray-100 min-h-[650px] flex flex-col justify-center">
      {/* Header Section */}
      <div className="mb-10 text-center space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-lg">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-gray-800">
          Pilih Rute Pengiriman
        </h3>
        <p className="text-gray-500 max-w-xl mx-auto">
          Tentukan lokasi asal dan tujuan secara detail untuk menghitung
          estimasi biaya pengiriman
        </p>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* ASAL */}
        <div className="space-y-5 p-6 bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-xl border border-orange-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-10 h-10 bg-orange-500 rounded-lg shadow-md">
              <svg
                className="w-5 h-5 text-white"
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
            </div>
            <h4 className="font-bold text-orange-800 text-xl">Lokasi Asal</h4>
          </div>
          <div className="space-y-4">
            <SelectField
              label="Provinsi"
              value={formData.provinsi_asal_id}
              onChange={handleProvinsiAsalChange}
              options={provinsiList}
              loading={loading.prov}
              placeholder="Pilih provinsi"
            />
            <SelectField
              label="Kabupaten/Kota"
              value={formData.kabupaten_asal_id}
              onChange={handleKabupatenAsalChange}
              options={kabupatenAsalList}
              loading={loading.kabAsal}
              disabled={!formData.provinsi_asal_id}
              placeholder="Pilih kabupaten/kota"
            />
            <SelectField
              label="Kecamatan"
              value={formData.kecamatan_asal_id}
              onChange={handleKecamatanAsalChange}
              options={kecamatanAsal}
              loading={loading.kecAsal}
              disabled={!formData.kabupaten_asal_id}
              placeholder="Pilih kecamatan"
            />
            <SelectField
              label="Kelurahan"
              value={formData.kelurahan_asal_id}
              onChange={handleKelurahanAsalChange}
              options={kelurahanAsal}
              loading={loading.kelAsal}
              disabled={!formData.kecamatan_asal_id}
              placeholder="Pilih kelurahan"
            />
          </div>
        </div>

        {/* TUJUAN */}
        <div className="space-y-5 p-6 bg-gradient-to-br from-green-50 to-emerald-100/50 rounded-xl border border-green-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-10 h-10 bg-green-600 rounded-lg shadow-md">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
            </div>
            <h4 className="font-bold text-green-800 text-xl">Lokasi Tujuan</h4>
          </div>
          <div className="space-y-4">
            <SelectField
              label="Provinsi"
              value={formData.provinsi_tujuan_id}
              onChange={handleProvinsiTujuanChange}
              options={provinsiList}
              loading={loading.prov}
              placeholder="Pilih provinsi"
            />
            <SelectField
              label="Kabupaten/Kota"
              value={formData.kabupaten_tujuan_id}
              onChange={handleKabupatenTujuanChange}
              options={kabupatenTujuanList}
              loading={loading.kabTujuan}
              disabled={!formData.provinsi_tujuan_id}
              placeholder="Pilih kabupaten/kota"
            />
            <SelectField
              label="Kecamatan"
              value={formData.kecamatan_tujuan_id}
              onChange={handleKecamatanTujuanChange}
              options={kecamatanTujuan}
              loading={loading.kecTujuan}
              disabled={!formData.kabupaten_tujuan_id}
              placeholder="Pilih kecamatan"
            />
            <SelectField
              label="Kelurahan"
              value={formData.kelurahan_tujuan_id}
              onChange={handleKelurahanTujuanChange}
              options={kelurahanTujuan}
              loading={loading.kelTujuan}
              disabled={!formData.kecamatan_tujuan_id}
              placeholder="Pilih kelurahan"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepRutePengiriman;
