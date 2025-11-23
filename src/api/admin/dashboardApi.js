// src/api/admin/dashboardApi.js
import axiosInstance from "../axiosInstance";

// GET /dashboard (lihat index.js backend: app.use("/dashboard", ...))
export async function getDashboard() {
  const res = await axiosInstance.get("/dashboard");
  // backend: { success, message, data }
  return res.data.data;
}
