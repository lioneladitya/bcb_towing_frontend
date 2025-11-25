// src/admin/routes/adminRoutes.jsx
import React from "react";
import AdminLayout from "../components/Layouts/adminLayout";
import DashboardPage from "../pages/dashboardPage";
import OrdersPage from "../pages/orderPage";
import HargaPage from "../pages/hargaPage";
import CustomerPage from "../pages/customerPage"; // ✅ UBAH: hapus '../admin/'

const adminRoutes = [
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "orders",
        element: <OrdersPage />,
      },
      {
        path: "harga",
        element: <HargaPage />,
      },
      {
        path: "customers", // ✅ TAMBAH route baru
        element: <CustomerPage />,
      },
    ],
  },
];

export default adminRoutes;
