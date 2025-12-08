// src/components/Fragments/Gallery.jsx
import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import BackgroundBlob from "../../Elements/Background/BackgroundBlob";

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
  const [showAll, setShowAll] = useState(false);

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

  if (!images || images.length === 0) {
    return (
      <div
        id="gallery"
        className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50"
      >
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
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setIsZoomed(false);
    document.body.style.overflow = "unset";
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

  const visibleImages = showAll ? images : images.slice(0, 6);

  return (
    <div
      id="gallery"
      className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50"
    >
      <BackgroundBlob />
      <div className="relative z-10 max-w-7xl mx-auto">
        <MotionWrapper delay={0}>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-600 px-5 py-2.5 rounded-full text-sm font-semibold mb-6 shadow-sm border border-blue-200/50">
              <Camera className="w-4 h-4" />
              GALLERY KAMI
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-5 tracking-tight">
              Galeri{" "}
            </h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Dokumentasi layanan towing terpercaya dan profesional untuk
              kendaraan Anda
            </p>
          </div>
        </MotionWrapper>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {visibleImages.map((img, index) => {
            // index di visibleImages harus dipetakan ke index asli jika showAll = false
            const realIndex = showAll ? index : index; // kalau nanti mau pakai pagination, tinggal disesuaikan
            return (
              <MotionWrapper key={realIndex} delay={100 + index * 60}>
                <div
                  className="group relative overflow-hidden rounded-2xl cursor-pointer bg-white shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-2"
                  onClick={() => openLightbox(realIndex)}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={img}
                      alt={`Gallery ${realIndex + 1}`}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
              </MotionWrapper>
            );
          })}
        </div>

        {/* Tombol Lihat Selengkapnya */}
        {images.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              {showAll ? "Tutup galeri" : "Lihat selengkapnya"}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/96 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          style={{ animation: "fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:bg-white/15 rounded-2xl p-3 transition-all duration-300 z-20 bg-white/10 backdrop-blur-md border border-white/20 hover:scale-110 hover:rotate-90"
            aria-label="Close"
          >
            <X className="w-7 h-7 transition-transform duration-300" />
          </button>

          {/* Navigation buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-6 text-white hover:bg-white/15 rounded-2xl p-4 transition-all duration-300 z-20 bg-white/10 backdrop-blur-md border border-white/20 hover:scale-110 hover:-translate-x-2"
                aria-label="Previous"
              >
                <ChevronLeft className="w-8 h-8 transition-transform duration-300" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-6 text-white hover:bg-white/15 rounded-2xl p-4 transition-all duration-300 z-20 bg-white/10 backdrop-blur-md border border-white/20 hover:scale-110 hover:translate-x-2"
                aria-label="Next"
              >
                <ChevronRight className="w-8 h-8 transition-transform duration-300" />
              </button>
            </>
          )}

          {/* Image container */}
          <div
            className="max-w-6xl w-full max-h-[85vh] relative"
            onClick={(e) => e.stopPropagation()}
            style={{
              animation:
                "scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <img
              src={selectedImage}
              alt="Selected"
              className={`max-w-full max-h-[85vh] w-auto h-auto mx-auto object-contain rounded-2xl shadow-2xl transition-all duration-700 ease-out ${
                isZoomed
                  ? "scale-150 cursor-zoom-out"
                  : "cursor-zoom-in hover:scale-105"
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            />

            {/* Counter */}
            <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 rounded-2xl shadow-xl border border-white/20">
              <p className="text-white font-bold text-base tracking-wide">
                {currentIndex + 1} / {images.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
