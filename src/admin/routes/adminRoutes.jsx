// src/admin/routes/adminRoutes.jsx
import React from "react"; // ← HARUS ada ini kalau pakai JSX
import DashboardPage from "../pages/dashboardPage";

const adminRoutes = [
  {
    path: "/admin",
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
    ],
  },
];

export default adminRoutes;
