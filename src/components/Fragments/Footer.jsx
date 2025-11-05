import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
  FaClock,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaTruck,
  FaShieldAlt,
  FaHeadset,
  FaCreditCard,
  FaArrowUp,
} from "react-icons/fa";

const MotionWrapper = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.3, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load Montserrat font and add blob animations
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    // Add blob animation styles
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes blob {
        0% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(30px, -50px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
        100% { transform: translate(0px, 0px) scale(1); }
      }
      .animate-blob {
        animation: blob 7s infinite;
      }
      .animation-delay-2000 {
        animation-delay: 2s;
      }
      .animation-delay-4000 {
        animation-delay: 4s;
      }
      .animation-delay-6000 {
        animation-delay: 6s;
      }
    `;
    document.head.appendChild(style);

    return () => {
      if (document.head.contains(link)) document.head.removeChild(link);
      if (document.head.contains(style)) document.head.removeChild(style);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const serviceHighlights = [
    {
      icon: FaTruck,
      title: "24/7 Siaga",
      desc: "Layanan Derek",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: FaShieldAlt,
      title: "Asuransi Terjamin",
      desc: "Kendaraan Aman",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: FaHeadset,
      title: "Customer Support",
      desc: "Respons Cepat",
      color: "from-green-500 to-green-600",
    },
    {
      icon: FaCreditCard,
      title: "Pembayaran Mudah",
      desc: "Cash & Non-Cash",
      color: "from-orange-500 to-orange-600",
    },
  ];

  const socialMedia = [
    {
      icon: FaFacebookF,
      href: "#",
      color: "hover:bg-blue-700",
      bg: "bg-blue-600",
    },
    {
      icon: FaInstagram,
      href: "#",
      color: "hover:bg-pink-600",
      bg: "bg-pink-500",
    },
    { icon: FaTwitter, href: "#", color: "hover:bg-sky-600", bg: "bg-sky-500" },
    { icon: FaYoutube, href: "#", color: "hover:bg-red-700", bg: "bg-red-600" },
    {
      icon: FaWhatsapp,
      href: "#",
      color: "hover:bg-green-600",
      bg: "bg-green-500",
    },
  ];

  return (
    <footer
      className="bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 text-slate-700 relative overflow-hidden"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      {/* Animated Background Elements - Decorative Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-6000"></div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-slate-50/80 to-purple-50/80"></div>
      </div>

      {/* Top Section - Services Highlight */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {serviceHighlights.map((service, index) => (
              <MotionWrapper key={index} delay={index * 0.1}>
                <motion.div
                  className="relative group cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                    {/* Hover Background Effect */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    />

                    <motion.div
                      className={`bg-gradient-to-br ${service.color} p-3 rounded-full relative z-10`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <service.icon className="text-2xl text-white" />
                    </motion.div>

                    <div className="relative z-10">
                      <motion.h4
                        className="font-bold text-slate-800"
                        initial={{ x: 0 }}
                        whileHover={{ x: 5 }}
                      >
                        {service.title}
                      </motion.h4>
                      <p className="text-sm text-slate-600">{service.desc}</p>
                    </div>
                  </div>
                </motion.div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Company Info - 4 columns */}
          <MotionWrapper className="md:col-span-4" delay={0.2}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <motion.img
                  src="/images/logo_bcb1.png"
                  alt="logo"
                  className="h-14 w-auto object-contain"
                  style={{ mixBlendMode: "multiply" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <motion.h2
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
                  whileHover={{ scale: 1.05 }}
                >
                  BCB TOWING
                </motion.h2>
              </div>
              <p className="mb-4">
                BCB Towing adalah jasa derek kendaraan terbaik yang tersebar di
                seluruh Indonesia. Kami cepat, murah dan profesional. Layanan
                penarikan terbaik untuk kebutuhan Anda.
              </p>
              {/* Social Media */}
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">
                  Ikuti Kami
                </h4>
                <div className="flex space-x-3">
                  {socialMedia.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      className={`${social.bg} ${social.color} text-white p-3 rounded-lg transition-colors`}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <social.icon />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </MotionWrapper>

          {/* Quick Links - 2 columns */}
          <MotionWrapper className="md:col-span-2" delay={0.3}>
            <h3 className="font-bold text-slate-800 mb-4 text-lg">
              AKSES CEPAT
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                "Home",
                "Pemesanan",
                "Cek Pemesanan",
                "Bengkel",
                "Tentang Kami",
              ].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a
                    href="#"
                    className="text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2 group"
                  >
                    <motion.span
                      className="w-1.5 h-1.5 bg-blue-600 rounded-full"
                      whileHover={{ scale: 1.5 }}
                    />
                    <span className="relative">
                      {item}
                      <motion.span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </MotionWrapper>

          {/* Services - 2 columns */}
          <MotionWrapper className="md:col-span-2" delay={0.4}>
            <h3 className="font-bold text-slate-800 mb-4 text-lg">LAYANAN</h3>
            <ul className="space-y-3 text-sm">
              {[
                "Derek Mobil",
                "Derek Motor",
                "Bantuan Darurat",
                "Layanan Antar Jemput",
                "Kemitraan",
              ].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a
                    href="#"
                    className="text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2 group"
                  >
                    <motion.span
                      className="w-1.5 h-1.5 bg-blue-600 rounded-full"
                      whileHover={{ scale: 1.5 }}
                    />
                    <span className="relative">
                      {item}
                      <motion.span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </MotionWrapper>

          {/* Contact Info - 4 columns */}
          <MotionWrapper className="md:col-span-4" delay={0.5}>
            <h3 className="font-bold text-slate-800 mb-4 text-lg">
              HUBUNGI KAMI
            </h3>
            <ul className="space-y-4 text-sm">
              {[
                {
                  icon: FaMapMarkerAlt,
                  title: "Alamat",
                  text: "Sukabumi, Kec. Buay Bahuga, Kabupaten Way Kanan, Lampung 32361",
                },
                {
                  icon: FaPhoneAlt,
                  title: "Telepon",
                  text: "+62 812-3456-7890",
                },
                {
                  icon: FaEnvelope,
                  title: "Email",
                  text: "info@bcbtowing.co.id",
                },
                {
                  icon: FaClock,
                  title: "Jam Operasional",
                  text: "24 Jam / 7 Hari",
                  extra: "● Siaga Setiap Saat",
                },
              ].map((contact, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3 group cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    className="bg-blue-100 p-2 rounded-lg mt-0.5 group-hover:bg-blue-200 transition-colors"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <contact.icon className="text-blue-600" />
                  </motion.div>
                  <div>
                    <p className="font-semibold text-slate-800 mb-1">
                      {contact.title}
                    </p>
                    <p className="text-slate-600">{contact.text}</p>
                    {contact.extra && (
                      <p className="text-xs text-green-600 font-semibold mt-1">
                        {contact.extra}
                      </p>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>
          </MotionWrapper>
        </div>
      </div>

      {/* CTA Section with Copyright - ELEGANT VERSION */}
      <motion.div
        className="bg-slate-900 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {/* Subtle Background Pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
          {/* CTA Content */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="text-white">
              <h3 className="text-2xl font-bold mb-2">
                Butuh Bantuan Sekarang?
              </h3>
              <p className="text-slate-400">
                Hubungi kami untuk layanan derek cepat dan profesional
              </p>
            </div>
            <div className="flex gap-3">
              <motion.a
                href="tel:(0266)6253204"
                className="bg-white text-slate-900 hover:bg-slate-100 px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(255,255,255,0.1)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <FaPhoneAlt />
                Telepon Kami
              </motion.a>
              <motion.a
                href="https://wa.me/6281234567890"
                className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(37, 99, 235, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <FaWhatsapp />
                WhatsApp
              </motion.a>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-slate-800 pt-6">
            <motion.div
              className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-slate-500">
                © 2025 BCB TOWING - Jasa Derek Kendaraan Terbaik. All rights
                reserved.
              </p>
              <div className="flex gap-6">
                {["Kebijakan Privasi", "Syarat & Ketentuan", "Legalitas"].map(
                  (item, index) => (
                    <motion.a
                      key={index}
                      href="#"
                      className="text-slate-500 hover:text-white transition-colors relative group"
                      whileHover={{ y: -2 }}
                    >
                      {item}
                      <motion.span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
                    </motion.a>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-lg z-50"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{
          scale: 1.1,
          boxShadow: "0 10px 30px rgba(37, 99, 235, 0.4)",
        }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.3 }}
      >
        <FaArrowUp />
      </motion.button>
    </footer>
  );
};

export default Footer;
