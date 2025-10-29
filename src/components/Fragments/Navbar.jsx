// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; // ✅ tambahkan useNavigate
import { FaBars, FaWhatsapp } from "react-icons/fa";
import Sidebar from "./Sidebar";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate(); // ✅ inisialisasi navigasi

  // Fungsi scroll ke section di halaman Home
  const scrollToSection = (section) => {
    if (location.pathname !== "/") {
      window.location.href = `/#${section}`;
    } else {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // Fungsi untuk menentukan apakah menu aktif
  const isActive = (path, sectionId = null) => {
    if (path && location.pathname === path) return true;
    if (sectionId && location.hash === `#${sectionId}`) return true;
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo & Judul */}
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            <img
              src="/images/logo_bcb.png"
              alt="Logo BCB TOWING"
              className="w-10 h-10 object-contain rounded-lg border-2 border-blue-500"
            />
            <div>
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                BCB TOWING
              </h1>
            </div>
          </div>

          {/* Menu Desktop */}
          <nav className="hidden md:flex space-x-8 text-base font-medium">
            {/* Beranda */}
            <div
              onClick={() => scrollToSection("home")}
              className={`px-4 py-2 rounded-md transition-all duration-300 cursor-pointer ${
                isActive("/", "home")
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <span
                className={`block transition-all duration-300 ${
                  isActive("/", "home")
                    ? "border-b-2 border-purple-500 pb-1"
                    : ""
                }`}
              >
                Beranda
              </span>
            </div>

            {/* Daftar Mobil */}
            <Link
              to="/pemesanan"
              className={`px-4 py-2 rounded-md transition-all duration-300 ${
                isActive("/pemesanan")
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <span
                className={`block transition-all duration-300 ${
                  isActive("/pemesanan")
                    ? "border-b-2 border-purple-500 pb-1"
                    : ""
                }`}
              >
                Pemesanan
              </span>
            </Link>

            {/* Bengkel */}
            <Link
              to="/bengkel"
              className={`px-4 py-2 rounded-md transition-all duration-300 ${
                isActive("/bengkel")
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <span
                className={`block transition-all duration-300 ${
                  isActive("/bengkel")
                    ? "border-b-2 border-purple-500 pb-1"
                    : ""
                }`}
              >
                Bengkel
              </span>
            </Link>

            {/* Perusahaan (Dropdown) */}
            <div className="relative group">
              <div
                className={`px-4 py-2 rounded-md transition-all duration-300 cursor-pointer flex items-center gap-1 ${
                  isActive("/tentang-kami") || isActive("/legalitas")
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                <span
                  className={`block transition-all duration-300 ${
                    isActive("/tentang-kami") || isActive("/legalitas")
                      ? "border-b-2 border-purple-500 pb-1"
                      : ""
                  }`}
                >
                  Perusahaan
                </span>
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isActive("/tentang-kami") || isActive("/legalitas")
                      ? "text-blue-700"
                      : "text-gray-600 group-hover:text-blue-600"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              <div className="absolute left-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform translate-y-2 transition-all duration-200">
                <Link
                  to="/tentang-kami"
                  className={`block px-4 py-2 rounded-t-md transition-all duration-300 ${
                    isActive("/tentang-kami")
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  Tentang Kami
                </Link>
                <Link
                  to="/legalitas"
                  className={`block px-4 py-2 rounded-b-md transition-all duration-300 ${
                    isActive("/legalitas")
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  Legalitas
                </Link>
              </div>
            </div>

            {/* Galeri */}
            <div
              onClick={() => scrollToSection("galeri")}
              className={`px-4 py-2 rounded-md transition-all duration-300 cursor-pointer ${
                isActive("#Gallery")
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <span
                className={`block transition-all duration-300 ${
                  isActive("galeri") ? "border-b-2 border-purple-500 pb-1" : ""
                }`}
              >
                Galeri
              </span>
            </div>

            {/* ✅ Kontak */}
            <div
              onClick={() => navigate("/contact")}
              className={`px-4 py-2 rounded-md transition-all duration-300 cursor-pointer ${
                isActive("/contact")
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <span
                className={`block transition-all duration-300 ${
                  isActive("/contact")
                    ? "border-b-2 border-purple-500 pb-1"
                    : ""
                }`}
              >
                Kontak
              </span>
            </div>
          </nav>

          {/* Tombol Hubungi Kami & Sidebar Mobile */}
          <div className="flex items-center space-x-4">
            {/* Tombol Hubungi Kami — Hanya muncul di desktop */}
            <a
              href="https://wa.me/6289630495291"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-full transition-all duration-300 items-center gap-2"
            >
              <FaWhatsapp className="w-5 h-5" />
              Hubungi Kami
            </a>

            {/* Tombol Sidebar (Mobile) — Tetap muncul di mobile */}
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden text-gray-700 text-xl transition-colors duration-300 hover:text-blue-600"
            >
              <FaBars />
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Mobile */}
      <Sidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export default Navbar;
