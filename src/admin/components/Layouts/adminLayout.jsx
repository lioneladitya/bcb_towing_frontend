// src/admin/components/AdminLayout.jsx
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Elements/sidebarAdmin";
import Navbar from "../Elements/navbarAdmin";
import { useAuth } from "../../context/authContext";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const { user, loading } = useAuth(); // { id, name, role, permissions: [] } atau null
  const permissions = user?.permissions || [];
  const hasAnyPermission = permissions.length > 0;

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const toggleCollapse = () => setIsSidebarCollapsed((prev) => !prev);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-sm text-gray-500">Memuat profil...</p>
      </div>
    );
  }

  // Jika tidak punya permission sama sekali → tampilkan halaman akses dibatasi
  if (!hasAnyPermission) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-8 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-pink-50 flex items-center justify-center">
            <span className="text-pink-600 text-2xl">!</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            Akses belum diberikan
          </h1>
          <p className="text-sm text-gray-600">
            Akun Anda sudah terdaftar, tetapi belum memiliki izin untuk
            mengakses panel admin. Silakan hubungi administrator jika Anda
            membutuhkan akses.
          </p>
        </div>
      </div>
    );
  }

  // Layout normal untuk admin/operator
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        isCollapsed={isSidebarCollapsed}
        toggleCollapse={toggleCollapse}
      />

      <div
        className={`
          min-h-screen transition-all duration-300
          ${isSidebarCollapsed ? "lg:ml-16" : "lg:ml-64"}
        `}
      >
        <Navbar
          toggleSidebar={toggleSidebar}
          isSidebarCollapsed={isSidebarCollapsed}
        />

        <main className="p-8 pt-25">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
