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
    <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
      {label}
    </label>
    <select
      value={value}
      onChange={onChange}
      disabled={disabled || loading}
      className={`w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-gray-50 hover:bg-white ${
        disabled ? "opacity-60 cursor-not-allowed" : ""
      }`}
    >
      <option value="">{loading ? "Memuat..." : placeholder}</option>
      {options.map((opt) => (
        <option key={opt.id} value={opt.id}>
          {opt.name}
        </option>
      ))}
    </select>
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
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 min-h-[650px] flex flex-col justify-center transition-all duration-300">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          Pilih Rute Pengiriman
        </h3>
        <p className="text-gray-500">
          Pilih lokasi asal dan tujuan secara detail
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ASAL */}
        <div className="space-y-6 p-6 bg-orange-50 rounded-xl">
          <h4 className="font-bold text-orange-700 text-lg">Lokasi Asal</h4>
          <div className="grid grid-cols-1 gap-4">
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
        <div className="space-y-6 p-6 bg-green-50 rounded-xl">
          <h4 className="font-bold text-green-700 text-lg">Lokasi Tujuan</h4>
          <div className="grid grid-cols-1 gap-4">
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
