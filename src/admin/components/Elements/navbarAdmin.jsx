// src/admin/components/Elements/navbarAdmin.jsx
import React, { useState, useEffect, useRef } from "react";
import {
  Bell,
  Search,
  ChevronDown,
  User,
  LogOut,
  X,
  Package,
  Menu,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const Navbar = ({ handleToggle, isSidebarCollapsed }) => {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSocketConnected, setIsSocketConnected] = useState(false);

  const notifRef = useRef(null);
  const userMenuRef = useRef(null);
  const socketRef = useRef(null);

  // Load user data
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
  const role = user?.role || "Administrator";
  const initial = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // WebSocket Connection with useRef for persistence
  useEffect(() => {
    // Gunakan VITE_SOCKET_URL khusus untuk Socket.IO
    let SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

    // Fallback: jika tidak ada VITE_SOCKET_URL, gunakan VITE_API_URL dan bersihkan path
    if (!SOCKET_URL) {
      SOCKET_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
      try {
        const url = new URL(SOCKET_URL);
        SOCKET_URL = `${url.protocol}//${url.host}`;
      } catch (e) {
        SOCKET_URL = "http://localhost:3000";
      }
    }

    console.log("🔌 Socket URL (final):", SOCKET_URL);

    // Only create socket if it doesn't exist
    if (!socketRef.current) {
      console.log("🔌 Initializing Socket Connection to:", SOCKET_URL);

      socketRef.current = io(SOCKET_URL, {
        transports: ["websocket", "polling"],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
        timeout: 10000,
        withCredentials: true, // Untuk CORS dengan credentials
      });

      // Connection event
      socketRef.current.on("connect", () => {
        console.log("✅ Socket Connected:", socketRef.current.id);
        setIsSocketConnected(true);
      });

      // Disconnection event
      socketRef.current.on("disconnect", (reason) => {
        console.log("❌ Socket Disconnected. Reason:", reason);
        setIsSocketConnected(false);
      });

      // Reconnection attempt
      socketRef.current.on("reconnect_attempt", (attempt) => {
        console.log("🔄 Reconnection attempt:", attempt);
      });

      // Reconnection success
      socketRef.current.on("reconnect", (attemptNumber) => {
        console.log("✅ Reconnected after", attemptNumber, "attempts");
        setIsSocketConnected(true);
      });

      // Connection error
      socketRef.current.on("connect_error", (error) => {
        console.error("❌ Connection Error:", error.message);
        console.error("Full error:", error);
      });

      // Listen for new orders
      socketRef.current.on("order:new", (order) => {
        console.log("🔔 New Order Event Received:", order);

        const newNotif = {
          id: order.id || Date.now(),
          type: "order",
          title: `Pesanan Baru #${order.order_code || order.id}`,
          description:
            order.origin_district_name && order.destination_district_name
              ? `${order.origin_district_name} → ${order.destination_district_name}`
              : order.customer_name
              ? `Dari ${order.customer_name}`
              : "Pesanan towing baru masuk",
          time: "Baru saja",
          timestamp: new Date().toISOString(),
          isRead: false,
        };

        console.log("✅ Creating notification object:", newNotif);

        // Use functional update to ensure we get the latest state
        setNotifications((prevNotifications) => {
          console.log(
            "📋 Previous notifications count:",
            prevNotifications.length
          );

          // Remove duplicate if exists
          const filtered = prevNotifications.filter(
            (n) => n.id !== newNotif.id
          );

          // Add new notification at the beginning and limit to 20
          const updated = [newNotif, ...filtered].slice(0, 20);

          console.log("🆕 Updated notifications count:", updated.length);
          console.log("🆕 New notifications array:", updated);

          return updated;
        });

        // Play notification sound (optional)
        try {
          const audio = new Audio("/notification.mp3");
          audio.play().catch((err) => {
            console.log("🔇 Audio play failed:", err.message);
          });
        } catch (error) {
          console.log("🔇 Audio not available");
        }

        // Show browser notification if permission granted
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Pesanan Baru!", {
            body: newNotif.description,
            icon: "/logo.png",
            tag: `order-${order.id}`,
          });
        }
      });
    }

    // Cleanup function
    return () => {
      if (socketRef.current) {
        console.log("🧹 Cleaning up socket connection");
        socketRef.current.off("connect");
        socketRef.current.off("disconnect");
        socketRef.current.off("reconnect_attempt");
        socketRef.current.off("reconnect");
        socketRef.current.off("connect_error");
        socketRef.current.off("order:new");
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, []);

  // Request notification permission on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then((permission) => {
        console.log("🔔 Notification permission:", permission);
      });
    }
  }, []);

  // Click outside to close dropdowns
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

  // ESC key to close
  useEffect(() => {
    const handleKeyboard = (e) => {
      if (e.key === "Escape") {
        setShowNotifications(false);
        setShowUserMenu(false);
      }
    };

    document.addEventListener("keydown", handleKeyboard);
    return () => document.removeEventListener("keydown", handleKeyboard);
  }, []);

  const handleLogout = () => {
    // Disconnect socket on logout
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }

    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/login");
  };

  const handleMarkAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header
      className={`
        fixed top-0 right-0 z-40 h-16
        bg-white border-b border-gray-200 shadow-sm
        transition-all duration-300 ease-in-out
        ${isSidebarCollapsed ? "lg:left-16" : "lg:left-64"}
        left-0
      `}
    >
      <div className="h-full px-4 lg:px-6 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-3 flex-1">
          {/* Menu Toggle Button */}
          <button
            onClick={handleToggle}
            aria-label="Toggle menu"
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-gray-700" />
          </button>

          {/* Search */}
          <div className="flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 hover:bg-gray-200 rounded transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-gray-500" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Socket Connection Status Indicator - Selalu tampil */}
          <div
            className={`w-2 h-2 rounded-full transition-colors ${
              isSocketConnected ? "bg-green-500" : "bg-red-500"
            }`}
            title={
              isSocketConnected
                ? "Socket Connected"
                : "Socket Disconnected"
            }
          />

          {/* Notification */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
              }}
              aria-label="Notifications"
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bell className="w-5 h-5 text-gray-600" />
              {unreadCount > 0 && (
                <>
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                </>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50">
                {/* Header */}
                <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-gray-900">
                      Notifikasi
                    </h3>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                        {unreadCount}
                      </span>
                    )}
                  </div>
                </div>

                {/* List */}
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-12 text-center">
                      <Bell className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">
                        Belum ada notifikasi
                      </p>
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => handleMarkAsRead(n.id)}
                        className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 ${
                          !n.isRead ? "bg-blue-50" : ""
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                            <Package className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <p className="text-sm font-semibold text-gray-900">
                                {n.title}
                              </p>
                              {!n.isRead && (
                                <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
                              )}
                            </div>
                            <p className="text-xs text-gray-600 mb-1">
                              {n.description}
                            </p>
                            <p className="text-xs text-gray-400">{n.time}</p>
                          </div>
                        </div>
                      </button>
                    ))
                  )}
                </div>

                {/* Footer */}
                {notifications.length > 0 && (
                  <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
                    <button
                      onClick={handleClearAll}
                      className="w-full text-center text-xs font-semibold text-red-600 hover:text-red-700 py-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      Hapus Semua
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 hover:bg-gray-50 rounded-lg px-2 py-1.5 transition-colors"
            >
              {/* Avatar */}
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-semibold shadow-sm">
                {initial}
              </div>

              {/* Name & Role - Hidden on mobile */}
              <div className="text-left hidden sm:block">
                <p className="text-sm font-semibold text-gray-900">
                  {displayName}
                </p>
                <p className="text-xs text-gray-500">{role}</p>
              </div>

              <ChevronDown
                className={`hidden sm:block w-4 h-4 text-gray-500 transition-transform ${
                  showUserMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* User Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50">
                {/* User Info */}
                <div className="px-4 py-4 border-b border-gray-100 bg-gradient-to-br from-blue-50 to-indigo-50">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-base font-bold shadow-md">
                      {initial}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-gray-900 truncate">
                        {displayName}
                      </p>
                      <p className="text-xs text-gray-600 truncate">{role}</p>
                    </div>
                  </div>
                </div>

                {/* Logout */}
                <div className="p-2 border-t border-gray-100">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-red-50 rounded-lg transition-colors text-sm text-red-600 font-bold"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Keluar</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
