// src/admin/routes/adminRoutes.jsx
import React from "react";
import AdminLayout from "../components/Layouts/adminLayout";
import DashboardPage from "../pages/dashboardPage";
import OrdersPage from "../pages/orderPage";
import HargaPage from "../pages/hargaPage";

const adminRoutes = [
  {
    path: "/admin",
    element: <AdminLayout />,     // <- WRAP semua halaman admin
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "orders",           // -> /admin/orders
        element: <OrdersPage />,
      },
      {
        path: "harga",            // -> /admin/harga
        element: <HargaPage />,
      },
    ],
  },
];

export default adminRoutes;
