// src/api/axiosInstance.js
import axios from "axios";

// Base URL dari .env
const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  console.warn("VITE_API_URL tidak ditemukan di .env!");
}

const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// === REQUEST INTERCEPTOR ===
axiosInstance.interceptors.request.use(
  (config) => {
    // ✅ PERBAIKAN: Ganti "token" menjadi "adminToken"
    const token = localStorage.getItem("adminToken");
    
    // ✅ Log untuk debugging
    console.log("🔑 Token from localStorage:", token);
    
    if (token && token !== "null" && token !== "undefined") {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("✅ Authorization header set:", config.headers.Authorization);
    } else {
      console.warn("⚠️ No valid token found");
    }
    
    return config;
  },
  (error) => {
    console.error("❌ Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// === RESPONSE INTERCEPTOR ===
axiosInstance.interceptors.response.use(
  (response) => {
    console.log("✅ Response received:", response.config.url);
    return response;
  },
  async (error) => {
    const { response, config } = error;

    // Log error untuk debugging
    console.error("❌ Response error:", {
      url: config?.url,
      status: response?.status,
      message: response?.data?.message || error.message
    });

    // 401: Unauthorized (token expired/invalid)
    if (response?.status === 401 && !config._retry) {
      console.warn("⚠️ Token expired atau tidak valid. Logout otomatis...");
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminUser");
      localStorage.removeItem("email");
      window.location.href = "/login?reason=expired";
      return Promise.reject(new Error("Sesi berakhir. Silakan login kembali."));
    }

    // 403: Forbidden (akses ditolak)
    if (response?.status === 403) {
      console.warn("⚠️ Akses ditolak (403)");
    }

    // Network error
    if (!response) {
      console.error("❌ Network error atau server tidak merespons");
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
