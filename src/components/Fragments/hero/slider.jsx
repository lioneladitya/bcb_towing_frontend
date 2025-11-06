import React, { useEffect, useState } from "react";

// Komponen MotionWrapper sederhana
const MotionWrapper = ({ children, delay = 0, direction = "up" }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  const directionClasses = {
    up: "translate-y-8",
    down: "-translate-y-8",
    left: "translate-x-8",
    right: "-translate-x-8"
  };

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible 
          ? "opacity-100 translate-y-0 translate-x-0" 
          : `opacity-0 ${directionClasses[direction]}`
      }`}
    >
      {children}
    </div>
  );
};

const slides = [
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing1.jpg?raw=true",
  "http://www.ljs-towing.com/images/photogallery/ljs-towing-surabaya.jpg",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing5.jpg?raw=true",
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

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

      {/* Overlay Gelap Elegant - Tanpa Gradient Biru */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col items-start justify-center text-white px-6 md:px-12 lg:px-24 z-20">

        {/* Judul Besar */}
        <MotionWrapper delay={0.3} direction="up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 leading-tight drop-shadow-2xl">
            BCB TOWING
          </h1>
        </MotionWrapper>

        {/* Subjudul / Lokasi */}
        <MotionWrapper delay={0.5} direction="up">
          <div className="flex items-center gap-3 mb-6 text-lg md:text-xl">
            <div className="bg-yellow-400/20 backdrop-blur-sm p-2 rounded-full border border-yellow-400/30">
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
            </div>
            <span className="font-semibold text-white/95 drop-shadow-lg">Siap Membantu Anda 24 Jam</span>
          </div>
        </MotionWrapper>

        {/* Deskripsi */}
        <MotionWrapper delay={0.7} direction="up">
          <p className="text-base sm:text-lg md:text-xl max-w-2xl mb-10 leading-relaxed text-white/90 drop-shadow-lg font-light">
            Dengan armada modern dan tim profesional, kami siap mengangkat
            kendaraan Anda kapan saja, di mana saja. Keamanan dan kenyamanan
            Anda adalah prioritas utama kami.
          </p>
        </MotionWrapper>

        {/* Tombol Aksi */}
        <MotionWrapper delay={0.9} direction="up">
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-4 px-10 rounded-full shadow-2xl shadow-blue-500/40 hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 text-lg">
              Pesan Sekarang
            </button>
          </div>
        </MotionWrapper>
      </div>

      {/* Navigation Buttons - Elegant Style */}
      <div className="absolute bottom-8 right-8 z-30 flex items-center gap-4">
        <button
          onClick={goToPrevSlide}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white p-3 rounded-full shadow-xl shadow-blue-500/30 transition-all duration-300 hover:scale-110"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={goToNextSlide}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white p-3 rounded-full shadow-xl shadow-blue-500/30 transition-all duration-300 hover:scale-110"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Dot Indicators - Bottom Center */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-12 h-3 bg-gradient-to-r from-blue-600 to-cyan-600 shadow-lg shadow-blue-500/50"
                : "w-3 h-3 bg-white/60 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;