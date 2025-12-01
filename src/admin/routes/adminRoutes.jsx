// src/admin/routes/adminRoutes.jsx
import React from "react";
import AdminLayout from "../components/Layouts/adminLayout";
import ProtectedRoute from "../components/Elements/protecetedRoutes";
import DashboardPage from "../pages/dashboardPage";
import OrdersPage from "../pages/pesanan/orderPage";
import OrderDetailPage from "../pages/pesanan/orderDetailPage";
import HistoryPage from "../pages/history/historyPage";
import HargaPage from "../pages/kelolaharga/hargaPage";
import HargaCreatePage from "../pages/kelolaharga/tambahHargaPage";
import HargaEditPage from "../pages/kelolaharga/editHargaPage";
import CustomerPage from "../pages/customerPage";
import UserPage from "../pages/user/userPage";
import CreateUserPage from "../pages/user/createUserPage";
import EditUserPage from "../pages/user/editUserPage";
import UserDetailPage from "../pages/user/userDetailPage";

const adminRoutes = [
  {
    path: "/admin",
    element: (
      <ProtectedRoute> {/* ✅ Wrap AdminLayout dengan ProtectedRoute */}
        <AdminLayout />
      </ProtectedRoute>
    ),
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
        path: "history",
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
      {
        path: "users",
        element: <UserPage />,
      },
      {
        path: "users/create",
        element: <CreateUserPage />,
      },
      {
        path: "users/edit/:id",
        element: <EditUserPage />,
      },
      {
        path: "users/:id",
        element: <UserDetailPage />,
      },
    ],
  },
];

export default adminRoutes;
