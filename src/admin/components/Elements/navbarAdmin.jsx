// src/admin/components/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  Bell,
  Search,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const Navbar = ({ toggleSidebar, isSidebarCollapsed }) => {  // ✅ TERIMA PROP
  console.log("🔁 Navbar RENDER");

  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [hasUnread, setHasUnread] = useState(false);
  const [user, setUser] = useState(null);

  const notifRef = useRef(null);
  const userMenuRef = useRef(null);

  // Ambil data user dari localStorage
  useEffect(() => {
    const stored = localStorage.getItem("adminUser");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        setUser(null);
      }
    }
  }, []);

  const displayName = user?.name || "Admin BCB Towing";
  const email = user?.email || "admin@bcbtowing.com";
  const initial = displayName.charAt(0).toUpperCase();

  // Koneksi WebSocket untuk notifikasi pesanan baru
  useEffect(() => {
    const socket = io("http://localhost:3000", {
      transports: ["websocket"],
    });

    socket.on("connect", () => {
      console.log("✅ NAVBAR socket connected:", socket.id);
    });

    socket.on("order:new", (o) => {
      console.log("🔔 NAVBAR TERIMA order:new:", o);

      const title = `Pesanan Baru #${o.order_code || o.id}`;

      let desc = "Pesanan towing baru masuk";
      if (o.origin_district_name && o.destination_district_name) {
        desc = `Dari ${o.origin_district_name} ke ${o.destination_district_name}`;
      } else if (o.customer_name) {
        desc = `Pesanan baru dari ${o.customer_name}`;
      }

      const newNotif = {
        id: o.id || Date.now(),
        title,
        description: desc,
        time: "Baru saja",
      };

      setNotifications((prev) => {
        const next = [newNotif, ...prev].slice(0, 10);
        console.log("📥 NAVBAR update notifications, length:", next.length);
        return next;
      });

      setHasUnread(true);
    });

    socket.on("disconnect", () => {
      console.log("❌ NAVBAR socket disconnected");
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setShowNotifications(false);
        setShowUserMenu(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  const handleToggleNotif = () => {
    console.log("🖱️ Toggle notif, sebelum:", showNotifications);
    setShowNotifications((prev) => !prev);
    setHasUnread(false);
  };

  return (
    <header 
      className={`
        fixed top-0 right-0 z-40 h-20 
        bg-white border-b border-gray-200 shadow-sm
        transition-all duration-300
        ${isSidebarCollapsed ? 'lg:left-16' : 'lg:left-64'}
        left-0
      `}
    >
      <div className="h-full px-6 lg:px-8 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-4 flex-1">
          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleSidebar}
            aria-label="Toggle menu"
            className="lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
              <input
                type="text"
                placeholder="Cari pesanan, pelanggan, atau rute..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white focus:border-blue-200 transition-all"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              />
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Language Selector */}
          <button
            className="hidden sm:flex items-center justify-center w-10 h-10 hover:bg-gray-100 rounded-xl transition-colors"
            aria-label="Change language"
          >
            <span className="text-xl">🇮🇩</span>
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={handleToggleNotif}
              aria-label="Notifications"
              className="relative flex items-center justify-center w-10 h-10 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <Bell className="w-5 h-5 text-gray-700" />
              {hasUnread && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-full mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                  <h3
                    className="font-bold text-sm text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Notifikasi
                  </h3>
                </div>
                <div className="max-h-96 overflow-y-auto scrollbar-thin">
                  {notifications.length === 0 ? (
                    <div
                      className="px-4 py-6 text-sm text-gray-500"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      Belum ada notifikasi pesanan.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <button
                        key={n.id}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                      >
                        <p
                          className="text-sm font-semibold text-gray-900"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {n.title}
                        </p>
                        <p
                          className="text-xs text-gray-600 mt-1"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {n.description}
                        </p>
                        <p
                          className="text-xs text-gray-400 mt-1.5"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {n.time}
                        </p>
                      </button>
                    ))
                  )}
                </div>
                <div className="px-4 py-3 border-t border-gray-100">
                  <button
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Lihat Semua Notifikasi
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="w-px h-8 bg-gray-200 mx-1"></div>

          {/* User Menu */}
          <div className="relative" ref={userMenuRef}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowUserMenu((prev) => !prev);
              }}
              className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 hover:bg-gray-100 rounded-xl transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md">
                <span
                  className="text-white text-sm font-bold"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {initial}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                  showUserMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                {/* User Info */}
                <div className="px-4 py-3.5 border-b border-gray-100 bg-gradient-to-br from-gray-50 to-white">
                  <p
                    className="font-bold text-sm text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {displayName}
                  </p>
                  <p
                    className="text-xs text-gray-500 mt-0.5"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {email}
                  </p>
                </div>

                {/* Menu Items */}
                <div className="p-2">
                  <button className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 rounded-lg transition-colors text-sm text-gray-700 font-medium group">
                    <User className="w-4 h-4 text-gray-500 group-hover:text-gray-700" />
                    <span style={{ fontFamily: "'Montserrat', sans-serif" }}>
                      Profil Saya
                    </span>
                  </button>
                  <button
                    onClick={() => navigate("/admin/settings")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 rounded-lg transition-colors text-sm text-gray-700 font-medium group"
                  >
                    <Settings className="w-4 h-4 text-gray-500 group-hover:text-gray-700" />
                    <span style={{ fontFamily: "'Montserrat', sans-serif" }}>
                      Pengaturan
                    </span>
                  </button>
                </div>

                {/* Logout */}
                <div className="p-2 border-t border-gray-100">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-red-50 rounded-lg transition-colors text-sm text-red-600 font-semibold group"
                  >
                    <LogOut className="w-4 h-4 text-red-500 group-hover:text-red-600" />
                    <span style={{ fontFamily: "'Montserrat', sans-serif" }}>
                      Keluar
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-6 pb-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cari..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white focus:border-blue-200 transition-all"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
