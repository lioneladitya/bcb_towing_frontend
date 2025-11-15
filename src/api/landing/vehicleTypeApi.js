import axiosInstance from "../axiosInstance";

const getVehicleTypes = async () => {
  try {
    const response = await axiosInstance.get("/vehicle-types");
    // Pastikan struktur respons benar
    if (response.data && response.data.success && Array.isArray(response.data.data)) {
      return response.data.data;
    } else {
      console.warn("⚠️ Format data kendaraan tidak valid:", response.data);
      return [];
    }
  } catch (error) {
    console.error("❌ Gagal mengambil data vehicle types:", error);
    return []; // ✅ jangan throw, cukup kembalikan array kosong agar komponen tetap aman
  }
};

export default getVehicleTypes;
    