// src/admin/routes/adminRoutes.jsx
import React from "react";
import DashboardPage from "../pages/dashboardPage";
import OrdersPage from "../pages/orderPage";

const adminRoutes = [
  {
    path: "/admin",
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "orders",          // -> /admin/orders
        element: <OrdersPage />,
      },
    ],
  },
];

export default adminRoutes;
