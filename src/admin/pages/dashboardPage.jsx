// src/admin/pages/DashboardPage.jsx
import React, { useState, useEffect } from "react";
import AdminLayout from "../components/adminLayout";
import DataTable from "../components/dataTable";
import Alert from "../components/alertAdmin";
import Badge from "../components/badge";
import StatCard from "../components/statCard";
import {
  ShoppingCart,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  MapPin,
  Calendar,
  Activity,
} from "lucide-react";

const DashboardPage = () => {
  const [showAlert, setShowAlert] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      icon: ShoppingCart,
      label: "Total Orders",
      value: "1,234",
      trend: "up",
      trendValue: "12.5",
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
    },
    {
      icon: Users,
      label: "Customers",
      value: "856",
      trend: "up",
      trendValue: "8.2",
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
    },
    {
      icon: DollarSign,
      label: "Revenue",
      value: "$45,678",
      trend: "up",
      trendValue: "15.3",
      gradient: "from-green-500 to-green-600",
      bgGradient: "from-green-50 to-green-100",
    },
    {
      icon: TrendingUp,
      label: "Growth",
      value: "+23%",
      trend: "up",
      trendValue: "5.1",
      gradient: "from-orange-500 to-orange-600",
      bgGradient: "from-orange-50 to-orange-100",
    },
  ];

  // Quick Stats for Today
  const todayStats = [
    {
      icon: CheckCircle,
      label: "Completed",
      value: "24",
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      icon: Clock,
      label: "In Progress",
      value: "8",
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      icon: AlertCircle,
      label: "Pending",
      value: "12",
      color: "text-yellow-600",
      bg: "bg-yellow-100",
    },
  ];

  const columns = [
    { label: "Order ID", key: "id" },
    { label: "Customer", key: "customer" },
    { label: "Service", key: "service" },
    {
      label: "Location",
      key: "location",
      render: (row) => (
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <MapPin className="w-3 h-3" />
          {row.location}
        </div>
      ),
    },
    {
      label: "Status",
      key: "status",
      render: (row) => <Badge variant={row.statusVariant}>{row.status}</Badge>,
    },
    { label: "Amount", key: "amount" },
  ];

  const orders = [
    {
      id: "#12345",
      customer: "John Doe",
      service: "Towing Service",
      location: "Jakarta",
      status: "Completed",
      statusVariant: "success",
      amount: "$150",
    },
    {
      id: "#12346",
      customer: "Jane Smith",
      service: "Emergency Towing",
      location: "Bandung",
      status: "Pending",
      statusVariant: "warning",
      amount: "$200",
    },
    {
      id: "#12347",
      customer: "Bob Johnson",
      service: "Car Transport",
      location: "Surabaya",
      status: "In Progress",
      statusVariant: "info",
      amount: "$350",
    },
    {
      id: "#12348",
      customer: "Alice Brown",
      service: "Roadside Assistance",
      location: "Medan",
      status: "Completed",
      statusVariant: "success",
      amount: "$120",
    },
    {
      id: "#12349",
      customer: "Charlie Wilson",
      service: "Towing Service",
      location: "Semarang",
      status: "In Progress",
      statusVariant: "info",
      amount: "$180",
    },
  ];

  // Recent Activity
  const recentActivity = [
    {
      action: "New order received",
      customer: "John Doe",
      time: "5 min ago",
      icon: ShoppingCart,
      color: "text-blue-600",
    },
    {
      action: "Payment confirmed",
      customer: "Jane Smith",
      time: "12 min ago",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      action: "Service completed",
      customer: "Bob Johnson",
      time: "25 min ago",
      icon: CheckCircle,
      color: "text-purple-600",
    },
    {
      action: "New customer registered",
      customer: "Alice Brown",
      time: "1 hour ago",
      icon: Users,
      color: "text-orange-600",
    },
  ];

  const formatDate = (date) => {
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  const formatTime = (date) => {
    return new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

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

        {/* Page Header with Date/Time */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 mt-1">
              Welcome to BCB Towing Admin Panel
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3">
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-5 h-5" />
              <span className="text-sm font-medium">
                {formatDate(currentTime)}
              </span>
            </div>
            <div className="h-6 w-px bg-gray-300" />
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5" />
              <span className="text-sm font-medium">
                {formatTime(currentTime)}
              </span>
            </div>
          </div>
        </div>

        {/* Today's Quick Stats */}
        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-lg">Today's Overview</h3>
            <Activity className="w-5 h-5 text-white/80" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {todayStats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className={`${stat.bg} p-2 rounded-lg`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-white/80 text-sm font-medium">
                      {stat.label}
                    </p>
                    <p className="text-white text-2xl font-bold">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders - 2/3 width */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">
                  Recent Orders
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Latest customer orders and their status
                </p>
              </div>
              <div className="p-6">
                <DataTable columns={columns} data={orders} actions />
              </div>
            </div>
          </div>

          {/* Recent Activity - 1/3 width */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 sticky top-6">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-900">
                  Recent Activity
                </h2>
              </div>
              <div className="p-4 space-y-4 max-h-[600px] overflow-y-auto">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className={`p-2 rounded-lg bg-gray-100`}>
                      <activity.icon className={`w-4 h-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {activity.action}
                      </p>
                      <p className="text-xs text-gray-500">
                        {activity.customer}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default DashboardPage;
