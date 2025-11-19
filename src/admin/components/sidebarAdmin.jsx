// src/admin/components/Sidebar.jsx
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Settings,
  LogOut,
  X,
  ChevronRight,
  ChevronLeft,
  DollarSign,
  Clock,
  Car,
} from "lucide-react";

const Sidebar = ({ isOpen, toggleSidebar, isCollapsed, toggleCollapse }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "Beranda",
      path: "/admin",
    },
    {
      icon: ShoppingCart,
      label: "Pesanan",
      path: "/admin/orders",
      badge: "12",
    },
    {
      icon: DollarSign,
      label: "Kelola Harga",
      path: "/admin/pricing",
    },
    {
      icon: Clock,
      label: "Riwayat",
      path: "/admin/history",
    },
    {
      icon: Users,
      label: "Pelanggan",
      path: "/admin/customers",
    },
    {
      icon: Car,
      label: "Armada",
      path: "/admin/vehicles",
    },
    {
      icon: Settings,
      label: "Pengaturan",
      path: "/admin/settings",
    },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white z-50 transition-all duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 border-r border-gray-100 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
        style={{
          boxShadow: "4px 0 24px -8px rgba(0, 0, 0, 0.08)",
        }}
      >
        {/* Header - Logo Only */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-gray-50">
          <div
            className={`flex items-center ${
              isCollapsed ? "justify-center w-full" : ""
            }`}
          >
            <div className="relative">
              <img
                src="/images/logo_bcb.png"
                alt="BCB Towing Logo"
                className={`object-contain ${
                  isCollapsed ? "h-9 w-9" : "h-10 w-auto"
                }`}
                style={{ mixBlendMode: "multiply" }}
              />
            </div>
            {!isCollapsed && (
              <span className="ml-3 text-xs text-gray-400 font-medium">
                Admin Dashboard
              </span>
            )}
          </div>
          <button
            onClick={toggleSidebar}
            className="lg:hidden text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-lg hover:bg-gray-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Collapse Toggle Button */}
        <button
          onClick={toggleCollapse}
          className="hidden lg:flex absolute -right-3 top-[4.5rem] w-6 h-6 bg-white hover:bg-gray-50 text-gray-400 hover:text-gray-600 rounded-full items-center justify-center shadow-lg border border-gray-100 transition-all duration-300 hover:scale-110"
        >
          {isCollapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>

        {/* User Profile Card */}
        {!isCollapsed && (
          <div className="m-4 p-3.5 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-100/50 hover:shadow-md transition-all duration-300 cursor-pointer group">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center shadow-sm">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 font-semibold text-sm truncate">
                  Admin User
                </p>
                <p className="text-blue-600 text-xs font-medium">Super Admin</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          {!isCollapsed && (
            <div className="flex items-center justify-between px-3 mb-3">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Menu Utama
              </p>
              <div className="h-px flex-1 ml-3 bg-gradient-to-r from-gray-200 to-transparent"></div>
            </div>
          )}

          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                className={`group relative flex items-center ${
                  isCollapsed ? "justify-center" : "justify-between"
                } px-3 py-2.5 rounded-xl transition-all duration-200 ${
                  isActive(item.path)
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
                title={isCollapsed ? item.label : ""}
              >
                {/* Active Indicator */}
                {isActive(item.path) && !isCollapsed && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
                )}

                <div className="flex items-center gap-3">
                  <div
                    className={`${
                      isActive(item.path) ? "" : "group-hover:scale-110"
                    } transition-transform duration-200`}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                  </div>
                  {!isCollapsed && (
                    <span className="font-medium text-sm">{item.label}</span>
                  )}
                </div>

                {!isCollapsed && (
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                          isActive(item.path)
                            ? "bg-white/20 text-white"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                    {isActive(item.path) && (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                )}

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-6 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                    {item.label}
                    {item.badge && (
                      <span className="ml-2 px-1.5 py-0.5 bg-red-500 rounded-full text-[10px] font-bold">
                        {item.badge}
                      </span>
                    )}
                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </nav>

        {/* Footer - Logout */}
        <div className="p-4 border-t border-gray-50 bg-gradient-to-b from-transparent to-gray-50/50">
          <button
            onClick={handleLogout}
            className={`group relative flex items-center ${
              isCollapsed ? "justify-center" : "gap-3"
            } w-full px-3 py-2.5 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200`}
            title={isCollapsed ? "Keluar" : ""}
          >
            <LogOut className="w-5 h-5 flex-shrink-0 group-hover:rotate-12 transition-transform duration-300" />
            {!isCollapsed && (
              <span className="font-medium text-sm">Keluar</span>
            )}

            {/* Tooltip for collapsed state */}
            {isCollapsed && (
              <div className="absolute left-full ml-6 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                Keluar
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
              </div>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
