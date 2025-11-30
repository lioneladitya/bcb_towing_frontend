// src/admin/routes/adminRoutes.jsx
import React from "react";
import AdminLayout from "../components/Layouts/adminLayout";
import DashboardPage from "../pages/dashboardPage";
import OrdersPage from "../pages/pesanan/orderPage";
import OrderDetailPage from "../pages/pesanan/orderDetailPage";
import HistoryPage from "../pages/history/historyPage"; // ← Import HistoryPage
import HargaPage from "../pages/kelolaharga/hargaPage";
import HargaCreatePage from "../pages/kelolaharga/tambahHargaPage";
import HargaEditPage from "../pages/kelolaharga/editHargaPage";
import CustomerPage from "../pages/customerPage";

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
        path: "orders/:id",
        element: <OrderDetailPage />,
      },
      {
        path: "history", // ← Route untuk History Page
        element: <HistoryPage />,
      },
      {
        path: "harga",
        element: <HargaPage />,
      },
      {
        path: "harga/new",
        element: <HargaCreatePage />,
      },
      {
        path: "harga/:id/edit",
        element: <HargaEditPage />,
      },
      {
        path: "customers",
        element: <CustomerPage />,
      },
    ],
  },
];

export default adminRoutes;
