// src/admin/components/Elements/sidebarAdmin.jsx
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  LogOut,
  X,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Clock,
  UserCog,
  UsersRound,
} from "lucide-react";
import axios from "axios";

const Sidebar = ({ isOpen, toggleSidebar, isCollapsed, toggleCollapse }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // ✅ State untuk badge count
  const [pendingCount, setPendingCount] = useState(0);

  const menuSections = [
    {
      title: "OVERVIEW",
      items: [
        {
          icon: LayoutDashboard,
          label: "Dashboard",
          path: "/admin",
        },
      ],
    },
    {
      title: "OPERASIONAL",
      items: [
        {
          icon: ShoppingCart,
          label: "Pesanan",
          path: "/admin/orders",
          badge: pendingCount > 0 ? pendingCount.toString() : null,
        },
        {
          icon: Clock,
          label: "Riwayat",
          path: "/admin/history",
        },
      ],
    },
    {
      title: "MANAJEMEN",
      items: [
        {
          icon: DollarSign,
          label: "Kelola Harga",
          path: "/admin/harga",
        },
        {
          icon: Users,
          label: "Pelanggan",
          path: "/admin/customers",
        },
      ],
    },
    {
      title: "SISTEM",
      items: [
        {
          icon: UsersRound,
          label: "Data Pengguna",
          path: "/admin/users",
        },
        {
          icon: UserCog,
          label: "Role & Permission",
          path: "/admin/roles",
        },
      ],
    },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  // ✅ Fetch pending count dari API
  const fetchPendingCount = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/orders/pending-count`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      if (response.data.success) {
        setPendingCount(response.data.count);
      }
    } catch (error) {
      console.error("Error fetching pending count:", error);
    }
  };

  // ✅ Keyboard shortcut untuk toggle collapse
  useEffect(() => {
    const handleKeyboard = (e) => {
      if (e.ctrlKey && e.key === "b") {
        e.preventDefault();
        toggleCollapse();
      }
    };
    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, [toggleCollapse]);

  // ✅ Initial fetch dan polling setiap 30 detik
  useEffect(() => {
    fetchPendingCount();
    
    const interval = setInterval(() => {
      fetchPendingCount();
    }, 30000); // Update setiap 30 detik

    return () => clearInterval(interval);
  }, []);

  // ✅ WebSocket listener untuk real-time update
  useEffect(() => {
    const socket = window.socket;
    
    if (socket) {
      socket.on("order:new", (data) => {
        console.log("🔔 Order baru masuk:", data);
        fetchPendingCount();
      });

      socket.on("order:updated", (data) => {
        console.log("🔄 Order diupdate:", data);
        fetchPendingCount();
      });

      return () => {
        socket.off("order:new");
        socket.off("order:updated");
      };
    }
  }, []);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar - Clean Modern Theme */}
      <aside
        role="navigation"
        aria-label="Main navigation"
        className={`
          fixed top-0 left-0 h-screen
          bg-white
          font-sans
          transition-all duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${isCollapsed ? "lg:w-16" : "lg:w-64"}
          w-64
          z-50
          flex flex-col
          border-r border-gray-200
          shadow-sm
        `}
      >
        {/* Collapse Toggle Button */}
        <button
          onClick={toggleCollapse}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden lg:flex absolute -right-3 top-24 w-6 h-6 bg-white border border-gray-200 rounded-full shadow-md hover:shadow-lg transition-all duration-200 items-center justify-center z-50 group"
        >
          {isCollapsed ? (
            <ChevronRight
              className="w-3.5 h-3.5 text-gray-600"
              strokeWidth={2.5}
            />
          ) : (
            <ChevronLeft
              className="w-3.5 h-3.5 text-gray-600"
              strokeWidth={2.5}
            />
          )}
        </button>

        {/* Header - Logo & Brand */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-gray-100">
          {!isCollapsed ? (
            <>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="/images/logo_bcb.png"
                    alt="BCB Towing Logo"
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div>
                  <h1
                    className="text-slate-900 font-bold text-xl tracking-tight"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    BCB TOWING
                  </h1>
                </div>
              </div>
              <button
                onClick={toggleSidebar}
                aria-label="Close sidebar"
                className="lg:hidden p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </>
          ) : (
            <div className="mx-auto">
              <img
                src="/images/logo_bcb.png"
                alt="BCB Towing Logo"
                className="w-12 h-12 object-contain"
              />
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin scroll-smooth">
          <div className="space-y-6">
            {menuSections.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                {/* Section Title */}
                {!isCollapsed && (
                  <p
                    className="px-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {section.title}
                  </p>
                )}

                {/* Section Items */}
                <ul className="space-y-0.5">
                  {section.items.map((item, itemIndex) => {
                    const active = isActive(item.path);
                    return (
                      <li key={itemIndex}>
                        <Link
                          to={item.path}
                          onClick={() =>
                            window.innerWidth < 1024 && toggleSidebar()
                          }
                          className={`
                            group relative flex items-center rounded-lg
                            transition-all duration-150
                            hover:scale-[1.02]
                            ${
                              isCollapsed
                                ? "justify-center px-2 py-2.5"
                                : "gap-3 px-3 py-2.5"
                            }
                            ${
                              active
                                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                                : "text-gray-600 hover:bg-gray-100"
                            }
                          `}
                          title={isCollapsed ? item.label : ""}
                        >
                          {/* Icon */}
                          <item.icon
                            className={`w-5 h-5 flex-shrink-0 ${
                              active ? "text-white" : "text-gray-600"
                            }`}
                            strokeWidth={2}
                          />

                          {!isCollapsed && (
                            <>
                              <span
                                className="flex-1 text-[13px] font-medium"
                                style={{
                                  fontFamily: "'Montserrat', sans-serif",
                                }}
                              >
                                {item.label}
                              </span>
                              {item.badge && (
                                <span
                                  className={`
                                    px-2 py-0.5 text-[11px] font-semibold rounded-md
                                    animate-pulse
                                    ${
                                      active
                                        ? "bg-white/20 text-white"
                                        : "bg-orange-500 text-white"
                                    }
                                  `}
                                  style={{
                                    fontFamily: "'Montserrat', sans-serif",
                                  }}
                                >
                                  {item.badge}
                                </span>
                              )}
                              {/* Right Chevron for active item */}
                              {active && (
                                <ChevronRight
                                  className="w-4 h-4 text-white"
                                  strokeWidth={2.5}
                                />
                              )}
                            </>
                          )}

                          {/* Tooltip for collapsed */}
                          {isCollapsed && (
                            <div
                              className="absolute left-full ml-2 px-2.5 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none whitespace-nowrap z-[60] shadow-lg"
                              style={{
                                fontFamily: "'Montserrat', sans-serif",
                              }}
                            >
                              {item.label}
                              {item.badge && (
                                <span
                                  className="ml-2 px-1.5 py-0.5 bg-orange-500 text-white rounded-md text-[10px] font-semibold"
                                  style={{
                                    fontFamily: "'Montserrat', sans-serif",
                                  }}
                                >
                                  {item.badge}
                                </span>
                              )}
                            </div>
                          )}

                          {/* Badge indicator for collapsed sidebar */}
                          {isCollapsed && item.badge && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        {/* Footer - Logout */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            aria-label="Logout"
            className={`
              group w-full flex items-center rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-150
              ${
                isCollapsed ? "justify-center px-2 py-2.5" : "gap-3 px-3 py-2.5"
              }
            `}
            title={isCollapsed ? "Keluar" : ""}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" strokeWidth={2} />
            {!isCollapsed && (
              <span
                className="text-[13px] font-medium"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Keluar
              </span>
            )}

            {isCollapsed && (
              <div
                className="absolute left-full ml-2 px-2.5 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none whitespace-nowrap z-[60] shadow-lg"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Keluar
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Scrollbar Style & Font Import */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');

        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(229, 231, 235, 0.8);
          border-radius: 999px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(209, 213, 219, 1);
        }
      `}</style>
    </>
  );
};

export default Sidebar;
