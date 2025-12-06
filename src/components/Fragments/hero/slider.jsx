import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Clock } from "lucide-react";

// Komponen MotionWrapper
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
    right: "-translate-x-8",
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
  {
    image:
      "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing1.jpg?raw=true",
    title: "Derek Kendaraan 24/7",
    subtitle: "Layanan Cepat & Profesional",
  },
  {
    image:
      "https://raw.githubusercontent.com/lioneladitya/IF22A-ElGasing/e77ad0b3f0226c53bd900c239cc748890ffe18d9/public/towing9.jpg",
    title: "Armada Modern & Terawat",
    subtitle: "Teknologi Terkini untuk Keamanan Anda",
  },
  {
    image:
      "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing5.jpg?raw=true",
    title: "Tim Berpengalaman",
    subtitle: "Lebih dari 10 Tahun Melayani Indonesia",
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Load Montserrat font
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => {
      if (document.head.contains(link)) document.head.removeChild(link);
    };
  }, []);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlay(false);
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlay(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
  };

  return (
    <div
      className="pt-[80px] relative w-full min-h-[calc(100vh-50px)] md:min-h-[calc(100vh-70px)] overflow-hidden"
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      {/* Gambar Slider dengan Ken Burns Effect */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-[1500ms] ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover object-center transition-transform duration-[8000ms] ease-out ${
              index === currentSlide ? "scale-105" : "scale-100"
            }`}
          />
        </div>
      ))}

      {/* Overlay dengan Multiple Gradients untuk depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30 z-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent z-20" />

      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col items-start justify-center text-white px-6 md:px-12 lg:px-24 z-30 max-w-7xl">
        {/* Badge */}
        <MotionWrapper delay={0.2} direction="up">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6">
            <Clock className="w-4 h-4 " />
            <span className="text-sm font-semibold text-white/90">
              24/7 Emergency Service
            </span>
          </div>
        </MotionWrapper>

        {/* Main Title - Animated per slide */}
        <MotionWrapper key={currentSlide} delay={0.3} direction="up">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4 leading-none">
            <span className="block text-white drop-shadow-2xl">BCB TOWING</span>
          </h1>
        </MotionWrapper>

        {/* Subtitle - Changes per slide */}
        <MotionWrapper
          key={`subtitle-${currentSlide}`}
          delay={0.4}
          direction="up"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-blue-400 drop-shadow-lg">
            {slides[currentSlide].title}
          </h2>
        </MotionWrapper>

        <MotionWrapper key={`desc-${currentSlide}`} delay={0.5} direction="up">
          <p className="text-lg md:text-xl text-white/80 mb-8 drop-shadow-lg font-medium">
            {slides[currentSlide].subtitle}
          </p>
        </MotionWrapper>

        {/* Location Badge */}
        <MotionWrapper delay={0.6} direction="up">
          <div className="flex items-center gap-3 mb-8 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-3 rounded-full">
            <MapPin className="w-5 h-5 text-blue-400" />
            <span className="font-semibold text-white">
              Bandar Lampung • Melayani Seluruh Indonesia
            </span>
          </div>
        </MotionWrapper>
      </div>

      {/* Bottom Controls Container */}
      <div className="absolute bottom-8 left-0 right-0 z-30 px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Dot Indicators - Left/Center */}
          <div className="flex items-center gap-3 bg-black/30 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-500 rounded-full ${
                  index === currentSlide
                    ? "w-12 h-3 bg-gradient-to-r from-blue-600 to-cyan-600 shadow-lg shadow-blue-500/50"
                    : "w-3 h-3 bg-white/40 hover:bg-white/60 hover:scale-125"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation Buttons - Right */}
          <div className="flex items-center gap-3">
            <button
              onClick={goToPrevSlide}
              className="group bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full border border-white/20 shadow-xl transition-all duration-300 hover:scale-110"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
            </button>

            <button
              onClick={goToNextSlide}
              className="group bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full border border-white/20 shadow-xl transition-all duration-300 hover:scale-110"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-30">
        <div
          key={currentSlide}
          className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 animate-progress"
          style={{ animationDuration: "6000ms" }}
        />
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress {
          animation: progress linear;
        }
      `}</style>
    </div>
  );
};

export default Slider;
