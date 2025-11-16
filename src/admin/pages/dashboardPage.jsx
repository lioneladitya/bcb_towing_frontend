// src/admin/pages/DashboardPage.jsx
import React, { useState } from "react";
import AdminLayout from "../components/adminLayout";
import DataTable from "../components/dataTable";
import Alert from "../components/alertAdmin";
import Badge from "../components/badge";
import StatCard from "../components/statCard";
import { ShoppingCart, Users, DollarSign, TrendingUp } from "lucide-react";

const DashboardPage = () => {
  const [showAlert, setShowAlert] = useState(true);

  const stats = [
    { icon: ShoppingCart, label: "Total Orders", value: "1,234", trend: "up", trendValue: "12.5" },
    { icon: Users, label: "Customers", value: "856", trend: "up", trendValue: "8.2" },
    { icon: DollarSign, label: "Revenue", value: "$45,678", trend: "up", trendValue: "15.3" },
    { icon: TrendingUp, label: "Growth", value: "+23%", trend: "up", trendValue: "5.1" },
  ];

  const columns = [
    { label: "Order ID", key: "id" },
    { label: "Customer", key: "customer" },
    { label: "Service", key: "service" },
    { 
      label: "Status", 
      key: "status",
      render: (row) => <Badge variant={row.statusVariant}>{row.status}</Badge>
    },
    { label: "Amount", key: "amount" },
  ];

  const orders = [
    { id: "#12345", customer: "John Doe", service: "Towing Service", status: "Completed", statusVariant: "success", amount: "$150" },
    { id: "#12346", customer: "Jane Smith", service: "Emergency Towing", status: "Pending", statusVariant: "warning", amount: "$200" },
    { id: "#12347", customer: "Bob Johnson", service: "Car Transport", status: "In Progress", statusVariant: "info", amount: "$350" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Alert */}
        {showAlert && (
          <Alert
            type="success"
            message="Welcome back! You have 5 new orders today."
            onClose={() => setShowAlert(false)}
          />
        )}

        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome to BCB Towing Admin Panel</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Recent Orders */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Orders</h2>
          <DataTable columns={columns} data={orders} actions />
        </div>
      </div>
    </AdminLayout>
  );
};

export default DashboardPage;
