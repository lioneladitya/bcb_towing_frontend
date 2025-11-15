import React from "react";

const BackgroundBlob = () => {
  return (
    <>
      {/* Animated Background Elements - Elegant Colored Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Muted Lavender Blob */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-200/50 rounded-full mix-blend-normal filter blur-3xl animate-blob-elegant will-change-transform"></div>
        
        {/* Soft Rose Blob */}
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-rose-200/45 rounded-full mix-blend-normal filter blur-3xl animate-blob-elegant animation-delay-4000 will-change-transform"></div>
        
        {/* Gentle Blue Blob */}
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-200/40 rounded-full mix-blend-normal filter blur-3xl animate-blob-elegant animation-delay-6000 will-change-transform"></div>
        
        {/* Subtle Teal Accent */}
        <div className="absolute top-1/3 right-10 w-64 h-64 bg-teal-200/35 rounded-full mix-blend-normal filter blur-3xl animate-blob-elegant animation-delay-2000 will-change-transform"></div>

        {/* Elegant Gradient Overlay with Soft Tones */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/75 via-blue-50/70 to-purple-50/65"></div>
        
        {/* Secondary Subtle Overlay for Depth */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-slate-50/30 to-rose-50/25"></div>
      </div>

      {/* Animasi CSS dengan GPU Optimization */}
      <style>{`
        @keyframes blob-elegant {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          33% {
            transform: translate3d(25px, -35px, 0) scale(1.08);
          }
          66% {
            transform: translate3d(-20px, 20px, 0) scale(0.92);
          }
        }

        .animate-blob-elegant {
          animation: blob-elegant 18s ease-in-out infinite;
          transform: translate3d(0, 0, 0);
          backface-visibility: hidden;
          perspective: 1000px;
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

        /* Reduce animations on lower-end devices */
        @media (prefers-reduced-motion: reduce) {
          .animate-blob-elegant {
            animation: none;
          }
        }

        /* Optimize for mobile devices */
        @media (max-width: 768px) {
          .animate-blob-elegant {
            animation-duration: 22s;
          }
        }
      `}</style>
    </>
  );
};

export default BackgroundBlob;
