// src/admin/components/AdminLayout.jsx
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Elements/sidebarAdmin";
import Navbar from "../Elements/navbarAdmin";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const toggleCollapse = () => setIsSidebarCollapsed((prev) => !prev);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        isCollapsed={isSidebarCollapsed}
        toggleCollapse={toggleCollapse}
      />

      {/* Main Content - Adaptive margin */}
      <div
        className={`
          min-h-screen transition-all duration-300
          ${isSidebarCollapsed ? "lg:ml-16" : "lg:ml-64"}
        `}
      >
        {/* Navbar */}
        <Navbar 
          toggleSidebar={toggleSidebar} 
          isSidebarCollapsed={isSidebarCollapsed}
        />

        {/* Page Content - ✅ TAMBAH pt-20 untuk offset navbar fixed */}
        <main className="p-8 pt-25">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
