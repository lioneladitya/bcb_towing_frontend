// src/components/Slider.jsx
import React, { useEffect, useState } from "react";
import MotionWrapper from "../MotionWrapper";

// Gambar slider yang disesuaikan dengan tema biru-putih elegan
const slides = [
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80", // Mobil modern di kota
  "http://www.ljs-towing.com/images/photogallery/ljs-towing-surabaya.jpg", // Mobil mewah putih
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80", // Mobil SUV modern
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Fungsi untuk navigasi manual
  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="pt-[80px] relative w-full min-h-[calc(100vh-50px)] md:min-h-[calc(100vh-70px)] overflow-hidden">

      {/* Gambar Slider */}
      {slides.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Slide ${index + 1}`}
          className={`absolute top-0 left-0 w-full h-full object-cover object-center transition-opacity duration-[1200ms] ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        />
      ))}

      {/* Overlay Teks dan Tombol */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-600/30 to-transparent flex flex-col items-start justify-center text-white px-6 md:px-12 lg:px-24 z-20">
        {/* Badge */}
        <MotionWrapper delay={0.1} direction="up">
          <div className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-4 flex items-center gap-2">
            <svg
              className="w-5 h-5 text-yellow-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 001.028.684l3.182.454a1 1 0 00.919-.502l1.976-9.88a1 1 0 00-1.176-.975L10 4.5l-9.01-4.5a1 1 0 00-1.176.975l1.976 9.88a1 1 0 00.919.502l3.182-.454a1 1 0 001.028-.684l1.07-3.292z" />
            </svg>
            Layanan Derek Terbaik se-Indonesia
          </div>
        </MotionWrapper>

        {/* Judul Besar */}
        <MotionWrapper delay={0.3} direction="up">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide mb-4 leading-tight">
            BCB TOWING
          </h1>
        </MotionWrapper>

        {/* Subjudul / Lokasi */}
        <MotionWrapper delay={0.5} direction="up">
          <div className="flex items-center gap-2 mb-4 text-lg">
            <svg
              className="w-6 h-6 text-yellow-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.995 1.995 0 01-2.828 0l-4.244-4.244a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            Siap Membantu Anda 24 Jam
          </div>
        </MotionWrapper>

        {/* Deskripsi */}
        <MotionWrapper delay={0.7} direction="up">
          <p className="text-sm sm:text-base md:text-lg max-w-2xl mb-8">
            Dengan armada modern dan tim profesional, kami siap mengangkat
            kendaraan Anda kapan saja, di mana saja. Keamanan dan kenyamanan
            Anda adalah prioritas utama kami.
          </p>
        </MotionWrapper>

        {/* Tombol Aksi */}
        <MotionWrapper delay={0.9} direction="up">
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium py-3 px-6 rounded-md shadow-lg hover:shadow-xl transition-all duration-300 hover:from-blue-700 hover:to-cyan-700">
              Pesan Sekarang
            </button>
          </div>
        </MotionWrapper>

        {/* Navigasi Manual (Panah)
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
          <button
            onClick={goToPrevSlide}
            className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 p-3 rounded-full transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={goToNextSlide}
            className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 p-3 rounded-full transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default Slider;
