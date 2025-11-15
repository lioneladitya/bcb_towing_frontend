// src/api/landing/wilayahApi.js
import axiosInstance from "../axiosInstance";

const wilayahApi = {
  // === PROVINSI ===
  getProvinsi: () => axiosInstance.get("/provinsis"),

  // === KABUPATEN ===
  getKabupaten: (provinsiId) =>
    axiosInstance.get("/kabupatens", { params: { provinsi_id: provinsiId } }),
  getKabupatenById: (id) => axiosInstance.get(`/kabupatens/${id}`),

  // === KECAMATAN ===
  getKecamatanByKabupaten: (kabupatenId) =>
    axiosInstance.get("/kecamatans", { params: { kabupaten_id: kabupatenId } }),
  getKecamatanById: (id) => axiosInstance.get(`/kecamatans/${id}`),

  // === KELURAHAN ===
  getKelurahanByKecamatan: (kecamatanId) =>
    axiosInstance.get("/kelurahans", { params: { kecamatan_id: kecamatanId } }),
  getKelurahanById: (id) => axiosInstance.get(`/kelurahans/${id}`),
};

export default wilayahApi;