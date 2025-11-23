// src/admin/components/Navbar.jsx
import React, { useState } from "react";
import { Menu, Bell, Search, ChevronDown } from "lucide-react";

const Navbar = ({ toggleSidebar }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-20 bg-white border-b border-gray-100">
      <div className="h-full px-8 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-6 flex-1">
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 hover:bg-gray-50 rounded-xl transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>

          {/* Search */}
          <div className="hidden md:block flex-1 max-w-lg">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Language */}
          <button className="hidden sm:flex items-center justify-center w-10 h-10 hover:bg-gray-50 rounded-xl transition-all">
            <span className="text-xl">🇮🇩</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative flex items-center justify-center w-10 h-10 hover:bg-gray-50 rounded-xl transition-all"
            >
              <Bell className="w-5 h-5 text-gray-700" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>

            {showNotifications && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)} />
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-20 overflow-hidden">
                  <div className="p-4 border-b border-gray-100">
                    <h3 className="font-bold text-sm text-gray-900">Notifikasi</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
                        <p className="text-sm font-semibold text-gray-900">Pesanan Baru #{i}234</p>
                        <p className="text-xs text-gray-500 mt-1">Order towing dari Jakarta Selatan</p>
                        <p className="text-xs text-gray-400 mt-1">5 menit yang lalu</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Divider */}
          <div className="w-px h-8 bg-gray-200"></div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 pl-1 pr-3 py-1 hover:bg-gray-50 rounded-xl transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <span className="text-white text-sm font-bold">A</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
            </button>

            {showUserMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowUserMenu(false)} />
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 z-20 overflow-hidden">
                  <div className="p-4 border-b border-gray-100 bg-gradient-to-br from-gray-50 to-white">
                    <p className="font-bold text-sm text-gray-900">Admin BCB Towing</p>
                    <p className="text-xs text-gray-500 mt-1">admin@bcbtowing.com</p>
                  </div>
                  <div className="p-2">
                    <button className="w-full text-left px-3 py-2.5 hover:bg-gray-50 rounded-xl transition-colors text-sm text-gray-700 font-medium">
                      Pengaturan Profil
                    </button>
                    <button className="w-full text-left px-3 py-2.5 hover:bg-gray-50 rounded-xl transition-colors text-sm text-gray-700 font-medium">
                      Preferensi
                    </button>
                  </div>
                  <div className="p-2 border-t border-gray-100">
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2.5 hover:bg-red-50 rounded-xl transition-colors text-sm text-red-600 font-semibold"
                    >
                      Keluar
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
