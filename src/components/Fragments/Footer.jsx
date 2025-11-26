import React, { useState, useEffect, useCallback, memo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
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
  FaCheck,
} from "react-icons/fa";
import BackgroundBlob from "../Elements/Background/BackgroundBlob";

// Memoized wrapper to prevent unnecessary re-renders
const MotionWrapper = memo(({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.3, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
));

// Memoized service card component
const ServiceCard = memo(({ service, index }) => (
  <MotionWrapper delay={index * 0.1}>
    <motion.div
      className="relative group cursor-pointer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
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
));

// Memoized social media button
const SocialButton = memo(({ social, index }) => (
  <motion.a
    href={social.href}
    target={social.target}
    rel={social.rel}
    className={`${social.bg} ${social.color} text-white p-3 rounded-lg transition-colors`}
    whileHover={{ scale: 1.2, rotate: 10 }}
    whileTap={{ scale: 0.9 }}
  >
    <social.icon />
  </motion.a>
));

// Link item untuk AKSES CEPAT (dengan bullet bulat)
const LinkItem = memo(({ item, index }) => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    
    if (item.route) {
      navigate(item.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } 
    else if (item.id) {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        console.warn(`Element dengan id "${item.id}" tidak ditemukan`);
      }
    }
  };

  return (
    <motion.li whileHover={{ x: 5 }}>
      <a
        href={item.route || `#${item.id || ''}`}
        onClick={handleClick}
        className="text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2 group"
      >
        <motion.span
          className="w-1.5 h-1.5 bg-blue-600 rounded-full"
          whileHover={{ scale: 1.5 }}
        />
        <span className="relative">
          {item.name}
          <motion.span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
        </span>
      </a>
    </motion.li>
  );
});

// Link item untuk LAYANAN (dengan checkmark)
const ServiceLinkItem = memo(({ item, index }) => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    
    if (item.route) {
      navigate(item.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } 
    else if (item.id) {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <motion.li whileHover={{ x: 5 }}>
      <a
        href={item.route || `#${item.id || ''}`}
        onClick={handleClick}
        className="text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-3 group"
      >
        {/* Icon Checkmark */}
        <motion.div whileHover={{ scale: 1.2 }}>
          <FaCheck className="text-blue-600 text-sm" />
        </motion.div>
        
        <span className="relative">
          {item.name}
          <motion.span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
        </span>
      </a>
    </motion.li>
  );
});

// Memoized contact item
const ContactItem = memo(({ contact, index }) => (
  <motion.li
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
      <p className="font-semibold text-slate-800 mb-1">{contact.title}</p>
      <p className="text-slate-600">{contact.text}</p>
      {contact.extra && (
        <p className="text-xs text-green-600 font-semibold mt-1">
          {contact.extra}
        </p>
      )}
    </div>
  </motion.li>
));

const Footer = () => {
  const navigate = useNavigate();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [hasPassedGallery, setHasPassedGallery] = useState(false);
  const galleryObserverRef = useRef(null);

  // Load Montserrat font once
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => {
      if (document.head.contains(link)) document.head.removeChild(link);
    };
  }, []);

  // IntersectionObserver untuk deteksi gallery section
  useEffect(() => {
    const galleryElement = document.querySelector(
      "#gallery, [data-gallery], .gallery-section"
    );

    if (!galleryElement) {
      console.warn(
        'Gallery element tidak ditemukan. Pastikan ada elemen dengan id="gallery", data-gallery, atau class="gallery-section"'
      );
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const rect = entry.boundingClientRect;
        const isAboveViewport = rect.bottom < 0;

        if (entry.isIntersecting) {
          setHasPassedGallery(true);
        } else if (isAboveViewport) {
          setHasPassedGallery(true);
        } else {
          setHasPassedGallery(false);
        }
      },
      {
        threshold: 0,
        rootMargin: "0px",
      }
    );

    observer.observe(galleryElement);
    galleryObserverRef.current = observer;

    return () => {
      if (galleryObserverRef.current) {
        galleryObserverRef.current.disconnect();
      }
    };
  }, []);

  // Update showScrollTop berdasarkan hasPassedGallery
  useEffect(() => {
    setShowScrollTop(hasPassedGallery);
  }, [hasPassedGallery]);

  // Memoized scroll handler
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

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
      href: "https://facebook.com/bcbtowing",
      color: "hover:bg-blue-700",
      bg: "bg-blue-600",
      target: "_blank",
      rel: "noopener noreferrer",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/bcbtowing?igsh=MTJ1YXFicWFudnJvOA==",
      color: "hover:bg-pink-600",
      bg: "bg-pink-500",
      target: "_blank",
      rel: "noopener noreferrer",
    },
    {
      icon: FaTwitter,
      href: "https://twitter.com/bcbtowing",
      color: "hover:bg-sky-600",
      bg: "bg-sky-500",
      target: "_blank",
      rel: "noopener noreferrer",
    },
    {
      icon: FaYoutube,
      href: "https://youtube.com/@bcbtowing",
      color: "hover:bg-red-700",
      bg: "bg-red-600",
      target: "_blank",
      rel: "noopener noreferrer",
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/6282183651773",
      color: "hover:bg-green-600",
      bg: "bg-green-500",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  ];

  const quickLinks = [
    { name: "Home", route: "/" },
    { name: "Pemesanan", route: "/pemesanan" },
    { name: "Cek Pemesanan", route: "/cek-pesanan" },
    { name: "Bengkel", route: "/bengkel" },
    { name: "Tentang Kami", id: "tentang-kami" }
  ];

  const services = [
    { name: "Derek Mobil", route: "/layanan/derek-mobil" },
    { name: "Derek Alat Mini", route: "/layanan/derek-mini" },
    { name: "Bantuan Darurat", route: "/layanan/bantuan-darurat" },
    { name: "Layanan Antar Jemput", route: "/layanan/antar-jemput" },
    { name: "Kemitraan", route: "/kemitraan" }
  ];

  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: "Alamat",
      text: "Jl. Ryacudu, Harapan Jaya, Kec. Sukarame, Kota Bandar Lampung, Lampung 35131",
    },
    {
      icon: FaPhoneAlt,
      title: "Telepon",
      text: "+62 821-8365-1773",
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
  ];

  const footerLinks = [
    {
      name: "Whatsapp",
      url: "https://wa.me/6282183651773"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/bcbtowing?igsh=MTJ1YXFicWFudnJvOA=="
    },
    {
      name: "Facebook",
      url: "https://facebook.com/bcbtowing"
    }
  ];

  return (
    <footer
      className="bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 text-slate-700 relative overflow-hidden"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <BackgroundBlob />

      {/* Top Section - Services Highlight */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {serviceHighlights.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Company Info */}
          <MotionWrapper className="md:col-span-4" delay={0.2}>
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
                className="text-2xl md:text-3xl font-black tracking-tight leading-none bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"
                style={{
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
              </motion.h2>
            </div>
            <p className="mb-4">
              BCB Towing adalah jasa derek kendaraan terbaik yang tersebar di
              seluruh Indonesia. Kami cepat, murah dan profesional. Layanan
              penarikan terbaik untuk kebutuhan Anda.
            </p>
            <div>
              <h4 className="font-semibold text-slate-800 mb-3">Ikuti Kami</h4>
              <div className="flex space-x-3">
                {socialMedia.map((social, index) => (
                  <SocialButton key={index} social={social} index={index} />
                ))}
              </div>
            </div>
          </MotionWrapper>

          {/* Quick Links - PAKAI BULLET BULAT */}
          <MotionWrapper className="md:col-span-2" delay={0.3}>
            <h3 className="font-bold text-slate-800 mb-4 text-lg">
              AKSES CEPAT
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((item, index) => (
                <LinkItem key={index} item={item} index={index} />
              ))}
            </ul>
          </MotionWrapper>

          {/* Services - PAKAI CHECKMARK */}
          <MotionWrapper className="md:col-span-2" delay={0.4}>
            <h3 className="font-bold text-slate-800 mb-4 text-lg">LAYANAN</h3>
            <ul className="space-y-3 text-sm">
              {services.map((item, index) => (
                <ServiceLinkItem key={index} item={item} index={index} />
              ))}
            </ul>
          </MotionWrapper>

          {/* Contact Info */}
          <MotionWrapper className="md:col-span-4" delay={0.5}>
            <h3 className="font-bold text-slate-800 mb-4 text-lg">
              HUBUNGI KAMI
            </h3>
            <ul className="space-y-4 text-sm">
              {contactInfo.map((contact, index) => (
                <ContactItem key={index} contact={contact} index={index} />
              ))}
            </ul>
          </MotionWrapper>
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        className="bg-slate-900 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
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
                href="tel:+6282183651773"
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
                href="https://wa.me/6282183651773"
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2"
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
                {footerLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-white transition-colors relative group"
                    whileHover={{ y: -2 }}
                  >
                    {link.name}
                    <motion.span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-lg z-50"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{
              scale: 1.1,
              boxShadow: "0 10px 30px rgba(37, 99, 235, 0.4)",
            }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default memo(Footer);
