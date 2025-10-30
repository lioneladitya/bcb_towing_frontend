// src/components/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";
import {
  FaTimes,
  FaHome,
  FaFileAlt,
  FaQrcode,
  FaSearch,
  FaNewspaper,
  FaTools,
  FaInfoCircle,
  FaEnvelope,
  FaShieldAlt,
  FaTruck,
  FaImages,
  FaWhatsapp,
} from "react-icons/fa";

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { icon: FaHome, label: "Home", link: "/", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { icon: FaInfoCircle, label: "Tentang", link: "/tentangkami", iconBg: "bg-green-100", iconColor: "text-green-600" },
    { icon: FaFileAlt, label: "Pemesanan", link: "/pemesanan", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { icon: FaQrcode, label: "Cek Harga", link: "/cek-harga", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { icon: FaSearch, label: "Cari Pemesanan", link: "/cari-pemesanan", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { icon: FaNewspaper, label: "Berita", link: "/berita", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { icon: FaTools, label: "Bengkel", link: "/bengkel", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { icon: FaEnvelope, label: "Hubungi Kami", link: "/hubungi-kami", iconBg: "bg-pink-100", iconColor: "text-pink-600" },
    { icon: FaShieldAlt, label: "Legalitas", link: "/legalitas", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { icon: FaTruck, label: "Layanan", link: "/layanan", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
    { icon: FaImages, label: "Gallery", link: "galeri", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
  ];

  // Fungsi untuk menutup sidebar saat klik menu
  const handleMenuClick = () => {
    onClose();
  };

  // Fungsi untuk mencegah close saat klik di dalam modal
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    <>
      {/* Backdrop - Klik di sini akan menutup sidebar */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar Modal - DI TENGAH */}
      <div
        className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-3xl shadow-2xl z-50 transition-all duration-300 ease-in-out flex flex-col max-h-[90vh] ${
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
        }`}
        onClick={handleModalClick}
      >
        {/* Header dengan Logo dan Close Button */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
              <FaTruck className="text-white text-xl" />
            </div>
            <div>
              <h2 className="font-bold text-xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">BCB TOWING</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-2"
          >
            <FaTimes size={24} />
          </button>
        </div>

        {/* Isi Navigasi Sidebar - Scrollable */}
        <nav className="flex-1 overflow-y-auto px-6 pb-6">
          <div className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={index}
                  to={item.link}
                  onClick={handleMenuClick}
                  className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-gray-50 transition-all duration-200 group"
                >
                  <div className={`w-11 h-11 rounded-full ${item.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`${item.iconColor} text-xl`} />
                  </div>
                  <span className="text-gray-700 text-base font-medium">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer - Tombol Hubungi Kami */}
        <div className="px-6 pb-6 pt-2 flex-shrink-0">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
            onClick={handleMenuClick}
          >
            <FaWhatsapp size={22} />
            Hubungi Kami
          </a>
        </div>
      </div>
    </>
  );
};

export default Sidebar;