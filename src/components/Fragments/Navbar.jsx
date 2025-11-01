// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaWhatsapp, FaChevronDown } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [manuallySelectedSection, setManuallySelectedSection] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();

  // Deteksi scroll untuk efek navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll ke atas saat pindah halaman (kecuali halaman home)
  useEffect(() => {
    if (location.pathname !== "/") {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  // Deteksi section mana yang sedang terlihat
  useEffect(() => {
    if (location.pathname !== "/") return;

    const observerOptions = {
      root: null,
      rootMargin: "-50% 0px -50% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    // Observe semua section
    const sections = ["home", "galeri"];
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [location.pathname]);

  // Fungsi scroll ke section di halaman Home
  const scrollToSection = (section) => {
    // Set manual selection saat user klik menu
    setManuallySelectedSection(section);
    
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        if (section === "home") {
          // Untuk home, scroll ke paling atas
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const element = document.getElementById(section);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }
      }, 100);
    } else {
      if (section === "home") {
        // Untuk home, selalu scroll ke paling atas halaman
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        // Untuk section lain, scroll ke element
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  // Fungsi untuk menentukan apakah menu aktif
  const isActive = (path, sectionId = null) => {
    // Untuk menu link biasa
    if (path && location.pathname === path) return true;

    // Untuk menu scroll, gunakan manuallySelectedSection bukan activeSection
    if (sectionId && location.pathname === "/" && manuallySelectedSection === sectionId) {
      return true;
    }

    return false;
  };

  const menuItems = [
    {
      label: "Beranda",
      action: () => scrollToSection("home"),
      type: "scroll",
      section: "home",
    },
    { label: "Pemesanan", path: "/pemesanan", type: "link" },
    { label: "Bengkel", path: "/bengkel", type: "link" },
    {
      label: "Perusahaan",
      type: "dropdown",
      items: [
        { label: "Tentang Kami", path: "/tentang-kami" },
        { label: "Legalitas", path: "/legalitas" },
      ],
    },
    {
      label: "Galeri",
      action: () => scrollToSection("galeri"),
      type: "scroll",
      section: "galeri",
    },
    { label: "Kontak", path: "/contact", type: "link" },
  ];

  return (
    <>
      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap");

        * {
          font-family: "Montserrat", sans-serif;
        }
      `}</style>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo & Text - Desain Elegan */}
            <motion.div
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => scrollToSection("home")}
              whileHover="hover"
              initial="initial"
            >
              <motion.div
                className="relative bg-white rounded-lg p-1.5"
                variants={{
                  initial: { scale: 1 },
                  hover: { scale: 1.05 },
                }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="/images/logo_bcb.png"
                  alt="Logo BCB TOWING"
                  className="h-14 w-auto object-contain"
                  style={{ mixBlendMode: "multiply" }}
                />
              </motion.div>

              <motion.div
                className="flex flex-col justify-center"
                variants={{
                  initial: { x: 0 },
                  hover: { x: 3 },
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.h1
                  className="text-2xl md:text-3xl font-black tracking-tight leading-none"
                  style={{
                    background:
                      "linear-gradient(135deg, #1e3a8a 0%, #0ea5e9 50%, #06b6d4 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    letterSpacing: "-0.02em",
                    textShadow:
                      "0 0 1px rgba(0, 0, 0, 0.15), 0.5px 0.5px 0 rgba(0, 0, 0, 0.1), -0.5px -0.5px 0 rgba(0, 0, 0, 0.1)",
                  }}
                  variants={{
                    initial: { scale: 1 },
                    hover: { scale: 1.02 },
                  }}
                >
                  BCB TOWING
                </motion.h1>
                <motion.p
                  className="text-[9px] md:text-[10px] font-medium tracking-wide mt-0.5"
                  style={{
                    color: "#64748b",
                    lineHeight: "1.2",
                  }}
                  variants={{
                    initial: { opacity: 0.8 },
                    hover: { opacity: 1 },
                  }}
                >
                  Solusi cepat saat darurat
                </motion.p>
              </motion.div>
            </motion.div>

            {/* Menu Desktop */}
            <nav className="hidden lg:flex items-center space-x-1">
              {menuItems.map((item, index) => (
                <React.Fragment key={index}>
                  {item.type === "link" && (
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link
                        to={item.path}
                        className="relative px-4 py-2 text-gray-700 font-medium text-sm group"
                      >
                        <span className="relative z-10 group-hover:text-blue-600 transition-colors duration-300">
                          {item.label}
                        </span>
                        {isActive(item.path) && (
                          <motion.div
                            layoutId="navbar-indicator"
                            className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg"
                            transition={{
                              type: "spring",
                              bounce: 0.2,
                              duration: 0.6,
                            }}
                          />
                        )}
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 origin-left"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </Link>
                    </motion.div>
                  )}

                  {item.type === "scroll" && (
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div
                        onClick={item.action}
                        className="relative px-4 py-2 text-gray-700 font-medium text-sm cursor-pointer group"
                      >
                        <span className="relative z-10 group-hover:text-blue-600 transition-colors duration-300">
                          {item.label}
                        </span>
                        {isActive(null, item.section) && (
                          <motion.div
                            layoutId="navbar-indicator"
                            className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg"
                            transition={{
                              type: "spring",
                              bounce: 0.2,
                              duration: 0.6,
                            }}
                          />
                        )}
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 origin-left"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </motion.div>
                  )}

                  {item.type === "dropdown" && (
                    <div
                      className="relative"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <motion.div
                        whileHover={{ y: -2 }}
                        className="relative px-4 py-2 text-gray-700 font-medium text-sm cursor-pointer group flex items-center gap-1"
                      >
                        <span className="relative z-10 group-hover:text-blue-600 transition-colors duration-300">
                          {item.label}
                        </span>
                        <motion.div
                          animate={{ rotate: dropdownOpen ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <FaChevronDown className="w-3 h-3 group-hover:text-blue-600 transition-colors duration-300" />
                        </motion.div>
                        {(isActive("/tentang-kami") ||
                          isActive("/legalitas")) && (
                          <motion.div
                            layoutId="navbar-indicator"
                            className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg"
                            transition={{
                              type: "spring",
                              bounce: 0.2,
                              duration: 0.6,
                            }}
                          />
                        )}
                      </motion.div>

                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 mt-2 w-52 bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100"
                          >
                            {item.items.map((subItem, subIndex) => (
                              <motion.div
                                key={subIndex}
                                whileHover={{ x: 4 }}
                                transition={{ duration: 0.2 }}
                              >
                                <Link
                                  to={subItem.path}
                                  className={`block px-4 py-3 text-sm font-medium transition-all duration-300 ${
                                    isActive(subItem.path)
                                      ? "bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-600"
                                      : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                  }`}
                                >
                                  {subItem.label}
                                </Link>
                              </motion.div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </nav>

            {/* CTA Button & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Tombol Hubungi Kami */}
              <motion.a
                href="https://wa.me/6289630495291"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-2.5 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                >
                  <FaWhatsapp className="w-5 h-5" />
                </motion.div>
                Hubungi Kami
              </motion.a>

              {/* Tombol Sidebar (Mobile) */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                className="lg:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors duration-300 rounded-lg hover:bg-blue-50"
              >
                <FaBars className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Mobile */}
      <Sidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />

      {/* Spacer untuk fixed navbar */}
      <div className="h-20" />
    </>
  );
};

export default Navbar;