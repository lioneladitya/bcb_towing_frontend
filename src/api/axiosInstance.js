// src/api/axiosInstance.js
import axios from "axios";

// Base URL dari .env
const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  console.warn("VITE_API_URL tidak ditemukan di .env!");
}

const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000, // 10 detik
  headers: {
    "Content-Type": "application/json",
  },
});

// === REQUEST INTERCEPTOR ===
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// === RESPONSE INTERCEPTOR ===
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { response, config } = error;

    // 401: Unauthorized (token expired/invalid)
    if (response?.status === 401 && !config._retry) {
      console.warn("Token expired atau tidak valid. Logout otomatis...");
      localStorage.removeItem("token");
      localStorage.removeItem("user"); // jika ada
      window.location.href = "/login?reason=expired";
      return Promise.reject(new Error("Sesi berakhir. Silakan login kembali."));
    }

    // 403: Forbidden (akses ditolak)
    if (response?.status === 403) {
      console.warn("Akses ditolak (403)");
      // Bisa redirect ke halaman error atau notifikasi
    }

    // Network error
    if (!response) {
      console.error("Network error atau server tidak merespons");
      // Bisa tampilkan toast: "Tidak ada koneksi internet"
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;