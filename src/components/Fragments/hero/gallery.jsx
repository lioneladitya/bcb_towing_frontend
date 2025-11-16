// src/components/Fragments/Gallery.jsx
import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2, Camera, ZoomIn } from "lucide-react";
import BackgroundBlob from "../../Elements/Background/BackgroundBlob";

// Motion Wrapper Component dengan easing yang lebih smooth
const MotionWrapper = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      } ${className}`}
    >
      {children}
    </div>
  );
};

const Gallery = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!selectedImage) return;
      
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [selectedImage, currentIndex]);

  // jika tidak ada gambar
  if (!images || images.length === 0) {
    return (
      <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
        <BackgroundBlob />
        <MotionWrapper>
          <div className="text-center relative z-10">
            <div className="w-28 h-28 mx-auto mb-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl flex items-center justify-center shadow-lg shadow-blue-100/50 border border-blue-100/50">
              <Camera className="w-14 h-14 text-blue-500" />
            </div>
            <p className="text-gray-600 text-lg font-medium">
              Tidak ada gambar untuk ditampilkan
            </p>
          </div>
        </MotionWrapper>
      </div>
    );
  }

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setSelectedImage(images[index]);
    setIsZoomed(false);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setIsZoomed(false);
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    const newIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(newIndex);
    setSelectedImage(images[newIndex]);
    setIsZoomed(false);
  };

  const prevImage = () => {
    const newIndex = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(newIndex);
    setSelectedImage(images[newIndex]);
    setIsZoomed(false);
  };

  return (
    <div className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      <BackgroundBlob />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section - Lebih refined */}
        <MotionWrapper delay={0}>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-6 shadow-sm border border-blue-200/50">
              <Camera className="w-4 h-4" />
              GALLERY KAMI
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-5 tracking-tight">
              Galeri <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">BCB Towing</span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Dokumentasi layanan towing terpercaya dan profesional untuk
              kendaraan Anda
            </p>
          </div>
        </MotionWrapper>

        {/* Gallery Grid - Masonry style untuk lebih dynamic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {images.map((img, index) => (
            <MotionWrapper key={index} delay={100 + index * 60}>
              <div
                className="group relative overflow-hidden rounded-2xl cursor-pointer bg-white shadow-lg hover:shadow-2xl transition-all duration-700 ease-out hover:-translate-y-2"
                onClick={() => openLightbox(index)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                    loading="lazy"
                  />

                  {/* Overlay gradient - lebih subtle */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  {/* Icon zoom - lebih modern */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 transform scale-50 group-hover:scale-100 transition-all duration-700 shadow-2xl border border-gray-100">
                      <ZoomIn className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>

                  {/* Card info bawah - lebih clean */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out">
                    <div className="bg-white/98 backdrop-blur-md rounded-xl p-5 shadow-xl border border-gray-100">
                      <p className="text-gray-900 font-bold text-base mb-1">
                        BCB Towing Service
                      </p>
                      <p className="text-gray-500 text-sm">
                        Photo {index + 1} of {images.length}
                      </p>
                    </div>
                  </div>

                  {/* Number badge - lebih elegant */}
                  <div className="absolute top-4 right-4 bg-gradient-to-br from-blue-600 to-cyan-500 text-white w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    {index + 1}
                  </div>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>

      {/* Lightbox Modal - Enhanced dengan backdrop blur */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/96 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          style={{ animation: "fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
          onClick={closeLightbox}
        >
          {/* Close button - lebih prominent */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:bg-white/15 rounded-2xl p-3 transition-all duration-300 z-20 bg-white/10 backdrop-blur-md border border-white/20 hover:scale-110 hover:rotate-90 group"
            aria-label="Close"
          >
            <X className="w-7 h-7 transition-transform duration-300" />
          </button>

          {/* Navigation buttons - lebih stylish */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-6 text-white hover:bg-white/15 rounded-2xl p-4 transition-all duration-300 z-20 bg-white/10 backdrop-blur-md border border-white/20 hover:scale-110 hover:-translate-x-2 group"
                aria-label="Previous"
              >
                <ChevronLeft className="w-8 h-8 transition-transform duration-300 group-hover:-translate-x-1" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-6 text-white hover:bg-white/15 rounded-2xl p-4 transition-all duration-300 z-20 bg-white/10 backdrop-blur-md border border-white/20 hover:scale-110 hover:translate-x-2 group"
                aria-label="Next"
              >
                <ChevronRight className="w-8 h-8 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </>
          )}

          {/* Image container dengan animasi yang lebih smooth */}
          <div
            className="max-w-6xl w-full max-h-[85vh] relative"
            onClick={(e) => e.stopPropagation()}
            style={{
              animation: "scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <img
              src={selectedImage}
              alt="Selected"
              className={`max-w-full max-h-[85vh] w-auto h-auto mx-auto object-contain rounded-2xl shadow-2xl transition-all duration-700 ease-out ${
                isZoomed ? "scale-150 cursor-zoom-out" : "cursor-zoom-in hover:scale-105"
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            />

            {/* Counter - lebih stylish dengan gradient */}
            <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 rounded-2xl shadow-xl border border-white/20">
              <p className="text-white font-bold text-base tracking-wide">
                {currentIndex + 1} / {images.length}
              </p>
            </div>
          </div>

          {/* Keyboard hints - lebih refined */}
          <div className="hidden md:flex absolute bottom-8 left-1/2 transform -translate-x-1/2 gap-8 text-white/70 text-sm">
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                <span className="bg-white/15 backdrop-blur-md px-4 py-2 rounded-xl border border-white/30 font-medium">
                  ←
                </span>
                <span className="bg-white/15 backdrop-blur-md px-4 py-2 rounded-xl border border-white/30 font-medium">
                  →
                </span>
              </div>
              <span className="font-medium">Navigate</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-white/15 backdrop-blur-md px-4 py-2 rounded-xl border border-white/30 font-medium">
                ESC
              </span>
              <span className="font-medium">Close</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-white/15 backdrop-blur-md px-4 py-2 rounded-xl border border-white/30 font-medium">
                Click
              </span>
              <span className="font-medium">Zoom</span>
            </div>
          </div>
        </div>
      )}

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default Gallery;
