// src/admin/routes/adminRoutes.jsx
import React from "react";
import AdminLayout from "../components/Layouts/adminLayout";
import DashboardPage from "../pages/dashboardPage";
import OrdersPage from "../pages/pesanan/orderPage";
import HargaPage from "../pages/kelolaharga/hargaPage";
import CustomerPage from "../pages/customerPage"; 
import HargaCreatePage from "../pages/kelolaharga/tambahHargaPage";
import HargaEditPage from "../pages/kelolaharga/editHargaPage";
import OrderDetailPage from "../pages/pesanan/orderDetailPage";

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
