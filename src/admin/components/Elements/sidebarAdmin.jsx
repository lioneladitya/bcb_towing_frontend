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
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Clock,
  Car,
  Truck,
} from "lucide-react";

const Sidebar = ({ isOpen, toggleSidebar, isCollapsed, toggleCollapse }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { 
      icon: LayoutDashboard, 
      label: "Dashboard", 
      path: "/admin",
      color: "bg-blue-500"
    },
    { 
      icon: ShoppingCart, 
      label: "Pesanan", 
      path: "/admin/orders", 
      badge: "12",
      color: "bg-purple-500"
    },
    { 
      icon: DollarSign, 
      label: "Kelola Harga", 
      path: "/admin/pricing",
      color: "bg-amber-500"
    },
    { 
      icon: Clock, 
      label: "Riwayat", 
      path: "/admin/history",
      color: "bg-cyan-500"
    },
    { 
      icon: Users, 
      label: "Pelanggan", 
      path: "/admin/customers",
      color: "bg-green-500"
    },
    { 
      icon: Car, 
      label: "Armada", 
      path: "/admin/vehicles",
      color: "bg-orange-500"
    },
    { 
      icon: Settings, 
      label: "Pengaturan", 
      path: "/admin/settings",
      color: "bg-slate-500"
    },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar - Dark Theme */}
      <aside
        className={`
          fixed top-0 left-0 h-screen
          bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950
          font-sans
          transition-all duration-300 ease-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${isCollapsed ? "lg:w-20" : "lg:w-64"}
          w-64
          z-50
          flex flex-col
          border-r border-slate-800
        `}
      >
        {/* Collapse Toggle Button - Premium Style */}
        <button
          onClick={toggleCollapse}
          className="hidden lg:flex absolute -right-3 top-24 w-7 h-7 bg-slate-800 border border-slate-700 rounded-full shadow-xl hover:bg-slate-700 hover:scale-110 transition-all duration-200 items-center justify-center z-50 group"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
          )}
        </button>

        {/* Header - Logo & Brand */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-slate-800">
          {!isCollapsed ? (
            <>
              <div className="flex items-center gap-3">
                {/* BCB Towing Logo */}
                <div className="relative group">
                  <div className="w-11 h-11 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Truck className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
                </div>
                {/* Brand Name - Premium Typography */}
                <div>
                  <h1 className="text-white font-bold text-base tracking-tight leading-tight">
                    BCB Towing
                  </h1>
                  <p className="text-slate-400 text-xs font-medium leading-tight">
                    Admin Panel
                  </p>
                </div>
              </div>
              <button
                onClick={toggleSidebar}
                className="lg:hidden p-1.5 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </>
          ) : (
            <div className="mx-auto relative group">
              <div className="w-11 h-11 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Truck className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin">
          <ul className="space-y-1.5">
            {menuItems.map((item) => {
              const active = isActive(item.path);
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                    className={`
                      group relative flex items-center rounded-xl
                      transition-all duration-200
                      ${isCollapsed ? "justify-center px-2 py-3" : "gap-3.5 px-3.5 py-3"}
                      ${active
                        ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/20"
                        : "text-slate-300 hover:bg-slate-800/50"
                      }
                    `}
                    title={isCollapsed ? item.label : ""}
                  >
                    {/* Icon Container */}
                    <div
                      className={`
                        w-9 h-9 flex items-center justify-center rounded-xl flex-shrink-0
                        transition-all duration-200
                        ${active 
                          ? 'bg-white/10 text-white shadow-md' 
                          : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-slate-200'
                        }
                      `}
                    >
                      <item.icon className="w-5 h-5" />
                    </div>

                    {!isCollapsed && (
                      <>
                        <span className="flex-1 text-sm font-semibold">{item.label}</span>
                        {item.badge && (
                          <span className={`
                            px-2 py-0.5 text-xs font-bold rounded-full
                            ${active 
                              ? 'bg-white/20 text-white' 
                              : 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                            }
                          `}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}

                    {/* Tooltip for collapsed */}
                    {isCollapsed && (
                      <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none whitespace-nowrap z-[60] shadow-2xl border border-slate-700">
                        {item.label}
                        {item.badge && (
                          <span className="ml-2 px-1.5 py-0.5 bg-red-500 text-white rounded-full text-xs font-bold">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer - Logout */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className={`
              group w-full flex items-center rounded-xl text-slate-300 hover:bg-slate-800/50 transition-all duration-200
              ${isCollapsed ? "justify-center px-2 py-3" : "gap-3.5 px-3.5 py-3"}
            `}
            title={isCollapsed ? "Keluar" : ""}
          >
            <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 text-slate-400 group-hover:bg-red-500/10 group-hover:text-red-400 transition-all flex-shrink-0">
              <LogOut className="w-5 h-5" />
            </div>
            {!isCollapsed && <span className="text-sm font-semibold">Keluar</span>}

            {isCollapsed && (
              <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none whitespace-nowrap z-[60] shadow-2xl border border-slate-700">
                Keluar
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Scrollbar Style - Dark Theme */}
      <style jsx global>{`
        .scrollbar-thin::-webkit-scrollbar { 
          width: 4px; 
        }
        .scrollbar-thin::-webkit-scrollbar-track { 
          background: transparent; 
        }
        .scrollbar-thin::-webkit-scrollbar-thumb { 
          background: rgba(51, 65, 85, 0.5); 
          border-radius: 999px; 
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover { 
          background: rgba(51, 65, 85, 0.8); 
        }
      `}</style>
    </>
  );
};

export default Sidebar;
