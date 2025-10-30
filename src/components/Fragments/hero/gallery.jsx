import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Camera } from 'lucide-react';

// Motion Wrapper Component
const MotionWrapper = ({ children, delay = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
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

  if (!images || images.length === 0) {
    return (
      <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Decorative Background Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-slate-50/80 to-purple-50/80"></div>
        
        <MotionWrapper>
          <div className="text-center relative z-10">
            <div className="w-24 h-24 mx-auto mb-6 bg-blue-50 rounded-2xl flex items-center justify-center">
              <Camera className="w-12 h-12 text-blue-500" />
            </div>
            <p className="text-gray-600 text-lg">Tidak ada gambar untuk ditampilkan</p>
          </div>
        </MotionWrapper>
      </div>
    );
  }

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setSelectedImage(images[index]);
    setIsZoomed(false);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setIsZoomed(false);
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
    <div className="relative min-h-screen py-16 px-4 overflow-hidden">
      {/* Decorative Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-6000"></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-slate-50/80 to-purple-50/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <MotionWrapper delay={0}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Camera className="w-4 h-4" />
              GALLERY KAMI
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Galeri <span className="text-blue-600">BCB Towing</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Dokumentasi layanan towing terpercaya dan profesional untuk kendaraan Anda
            </p>
          </div>
        </MotionWrapper>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <MotionWrapper key={index} delay={100 + index * 80}>
              <div
                className="group relative overflow-hidden rounded-2xl cursor-pointer bg-white shadow-md hover:shadow-2xl transition-all duration-500"
                onClick={() => openLightbox(index)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* Image */}
                  <img
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Hover Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="bg-white rounded-xl p-4 transform scale-75 group-hover:scale-100 transition-all duration-500 shadow-xl">
                      <Maximize2 className="w-7 h-7 text-blue-600" />
                    </div>
                  </div>
                  
                  {/* Bottom Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                      <p className="text-gray-900 font-bold text-base">BCB Towing Service</p>
                      <p className="text-gray-500 text-sm mt-1">Photo {index + 1} of {images.length}</p>
                    </div>
                  </div>

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-2 group-hover:translate-y-0">
                    VIEW
                  </div>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          style={{ animation: 'fadeIn 0.3s ease-out' }}
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white hover:bg-white/10 rounded-xl p-2.5 transition-all duration-300 z-20 bg-white/5 backdrop-blur-sm border border-white/10 hover:scale-110"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 md:left-6 text-white hover:bg-white/10 rounded-xl p-3 transition-all duration-300 z-20 bg-white/5 backdrop-blur-sm border border-white/10 hover:scale-110 hover:-translate-x-1"
                aria-label="Previous"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 md:right-6 text-white hover:bg-white/10 rounded-xl p-3 transition-all duration-300 z-20 bg-white/5 backdrop-blur-sm border border-white/10 hover:scale-110 hover:translate-x-1"
                aria-label="Next"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </>
          )}

          {/* Image Container */}
          <div
            className="max-w-6xl w-full max-h-[85vh] relative"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
          >
            <img
              src={selectedImage}
              alt="Selected"
              className={`max-w-full max-h-[85vh] w-auto h-auto mx-auto object-contain rounded-xl shadow-2xl transition-transform duration-500 ${
                isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            />

            {/* Image Counter */}
            <div className="absolute -bottom-14 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-xl px-6 py-3 rounded-full border border-white/20">
              <p className="text-white font-semibold text-base">
                {currentIndex + 1} / {images.length}
              </p>
            </div>
          </div>

          {/* Navigation Hint */}
          <div className="hidden md:flex absolute bottom-6 left-1/2 transform -translate-x-1/2 gap-6 text-white/50 text-sm">
            <div className="flex items-center gap-2">
              <span className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/20">←</span>
              <span className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/20">→</span>
              <span>Navigate</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/20">ESC</span>
              <span>Close</span>
            </div>
          </div>
        </div>
      )}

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

        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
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
      `}</style>
    </div>
  );
};

// Demo Component
const GalleryDemo = () => {
  const sampleImages = [
    'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800',
    'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=800',
    'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800',
    'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=800',
  ];

  return <Gallery images={sampleImages} />;
};

export default GalleryDemo;