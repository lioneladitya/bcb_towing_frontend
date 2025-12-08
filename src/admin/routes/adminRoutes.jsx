// src/admin/routes/adminRoutes.jsx
import React from "react";
import AdminLayout from "../components/Layouts/adminLayout";
import ProtectedRoute from "../components/Elements/protecetedRoutes";
import { AuthProvider } from "../context/authContext"; // ⬅️ TAMBAHKAN INI

import DashboardPage from "../pages/dashboardPage";
import OrdersPage from "../pages/pesanan/orderPage";
import OrderDetailPage from "../pages/pesanan/orderDetailPage";
import HistoryPage from "../pages/history/historyPage";
import HargaPage from "../pages/kelolaharga/hargaPage";
import HargaCreatePage from "../pages/kelolaharga/tambahHargaPage";
import HargaEditPage from "../pages/kelolaharga/editHargaPage";
import CustomerPage from "../pages/customer/customerPage";
import CustomerDetailPage from "../pages/customer/customerDetailPage";
import UserPage from "../pages/user/userPage";
import CreateUserPage from "../pages/user/createUserPage";
import EditUserPage from "../pages/user/editUserPage";
import UserDetailPage from "../pages/user/userDetailPage";
import RoleListPage from "../pages/role/roleListPage";
import RoleDetailPage from "../pages/role/roleDetailPage";
import RoleEditPage from "../pages/role/roleEditPage";
import RoleCreatePage from "../pages/role/roleCreatePage";

const adminRoutes = [
  {
    path: "/admin",
    element: (
      <AuthProvider>
        {" "}
        {/* ⬅️ TAMBAHKAN INI */}
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      </AuthProvider>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "orders", element: <OrdersPage /> },
      { path: "orders/:id", element: <OrderDetailPage /> },
      { path: "history", element: <HistoryPage /> },
      { path: "harga", element: <HargaPage /> },
      { path: "harga/new", element: <HargaCreatePage /> },
      { path: "harga/:id/edit", element: <HargaEditPage /> },
      { path: "customers", element: <CustomerPage /> },
      { path: "customers/:id", element: <CustomerDetailPage /> },
      { path: "users", element: <UserPage /> },
      { path: "users/create", element: <CreateUserPage /> },
      { path: "users/edit/:id", element: <EditUserPage /> },
      { path: "users/:id", element: <UserDetailPage /> },
      { path: "roles", element: <RoleListPage /> },
      { path: "roles/create", element: <RoleCreatePage /> },
      { path: "roles/:id", element: <RoleDetailPage /> },
      { path: "roles/:id/edit", element: <RoleEditPage /> },
    ],
  },
];

export default adminRoutes;
