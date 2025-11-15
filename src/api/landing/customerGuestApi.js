import axiosInstance from "../axiosInstance";

const customerGuestApi = {
  // Ambil semua customer guest (kalau perlu dipakai di FE/admin)
  getAll: () => axiosInstance.get("/customers-guest"),

  // Ambil 1 customer guest berdasarkan ID
  getById: (id) => axiosInstance.get(`/customers-guest/${id}`),

  // Buat customer guest baru (dipakai saat customer yakin buat pesanan)
  create: (payload) => axiosInstance.post("/customers-guest", payload),

  // Update data customer guest (opsional, lebih kepake di admin)
  update: (id, payload) => axiosInstance.put(`/customers-guest/${id}`, payload),

  // Hapus customer guest (opsional, lebih kepake di admin)
  remove: (id) => axiosInstance.delete(`/customers-guest/${id}`),
};

export default customerGuestApi;
