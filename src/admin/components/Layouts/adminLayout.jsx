// src/admin/components/AdminLayout.jsx
import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Elements/sidebarAdmin";
import Navbar from "../Elements/navbarAdmin";
import { useAuth } from "../../context/authContext";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const { user, loading } = useAuth();
  const permissions = user?.permissions || [];
  const hasAnyPermission = permissions.length > 0;

  // Toggle untuk mobile - buka/tutup sidebar
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  // Toggle untuk desktop - collapse/expand sidebar
  const toggleCollapse = () => setIsSidebarCollapsed((prev) => !prev);

  // Universal toggle - deteksi device dan panggil fungsi yang sesuai
  const handleToggle = () => {
    const isMobile = window.innerWidth < 1024;
    if (isMobile) {
      toggleSidebar(); // Mobile: buka/tutup
    } else {
      toggleCollapse(); // Desktop: collapse/expand
    }
  };

  // Auto-close sidebar saat resize ke desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-sm text-gray-500">Memuat profil...</p>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        isCollapsed={isSidebarCollapsed}
        toggleCollapse={toggleCollapse}
        handleToggle={handleToggle}
      />

      {/* Main Content Area */}
      <div
        className={`
          min-h-screen transition-all duration-300
          ${isSidebarCollapsed ? "lg:ml-16" : "lg:ml-64"}
        `}
      >
        {/* Navbar dengan margin yang sama seperti sidebar */}
        <Navbar
          handleToggle={handleToggle}
          isSidebarCollapsed={isSidebarCollapsed}
        />

        {/* Main content dengan padding yang pas */}
        <main className="p-6 pt-20">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
