// src/admin/components/Navbar.jsx
import React, { useState } from "react";
import { Menu, Bell, Search, Settings, X } from "lucide-react";

const Navbar = ({ toggleSidebar, isSidebarCollapsed }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  const breadcrumbs = [
    { label: "Dashboards", link: "/admin" },
    { label: "Analytics", link: null },
  ];

  return (
    <header
      className={`h-16 bg-white border-b border-gray-100 fixed top-0 right-0 z-30 transition-all duration-300 ${
        isSidebarCollapsed ? "left-0 lg:left-20" : "left-0 lg:left-64"
      }`}
    >
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left: Breadcrumb & Title */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="lg:hidden text-gray-600 hover:text-gray-900"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="hidden md:block">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-0.5">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={index}>
                  {crumb.link ? (
                    <a href={crumb.link} className="hover:text-gray-700">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="font-semibold text-gray-900">
                      {crumb.label}
                    </span>
                  )}
                  {index < breadcrumbs.length - 1 && (
                    <span className="text-gray-400">/</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Search, Notifications, Settings */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 px-4 py-2 rounded-lg w-80 focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search here"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none text-sm w-full text-gray-700 placeholder:text-gray-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Icons */}
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>

          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {showNotifications && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowNotifications(false)}
                />
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900 text-sm">
                      Notifications
                    </h3>
                  </div>
                  <div className="p-2 text-sm text-gray-500 text-center">
                    No new notifications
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
