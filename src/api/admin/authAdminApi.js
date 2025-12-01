// src/api/admin/authAdminApi.js
import axiosInstance from "../axiosInstance"; // sesuaikan path

const authAdminApi = {
  // Ambil profil user yang sedang login (dipakai di AuthContext)
  async me() {
    const res = await axiosInstance.get("/auth/me"); // pastikan route backend-nya ada
    // backend kamu biasanya pakai bentuk { success, message, data }
    return res.data;
  },

  // Opsional: login/logout kalau mau satu tempat
  async login(payload) {
    // { email, password }
    const res = await axiosInstance.post("/auth/login", payload);
    return res.data;
  },

  async register(payload) {
    const res = await axiosInstance.post("/auth/register", payload);
    return res.data;
  },
};

export default authAdminApi;
