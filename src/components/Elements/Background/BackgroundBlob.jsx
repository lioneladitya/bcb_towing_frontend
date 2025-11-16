import React from "react";

const BackgroundBlob = () => {
  return (
    <>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main blurred blobs */}
        <div className="absolute -top-32 -left-24 w-80 h-80 bg-cyan-300/55 rounded-full mix-blend-normal blur-3xl animate-blob-elegant will-change-transform" />
        <div className="absolute -bottom-32 -right-16 w-96 h-96 bg-blue-300/45 rounded-full mix-blend-normal blur-3xl animate-blob-elegant animation-delay-3000 will-change-transform" />
        <div className="absolute top-1/3 -right-10 w-72 h-72 bg-indigo-300/40 rounded-full mix-blend-normal blur-3xl animate-blob-elegant animation-delay-6000 will-change-transform" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-emerald-300/35 rounded-full mix-blend-normal blur-3xl animate-blob-elegant animation-delay-4500 will-change-transform" />

        {/* Soft center glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[520px] h-[520px] bg-gradient-radial from-white/90 via-blue-50/65 to-transparent rounded-full blur-2xl" />
        </div>

        {/* Diagonal light streaks */}
        <div className="absolute -top-32 left-10 w-[140%] h-40 bg-gradient-to-r from-cyan-50/40 via-white/30 to-transparent rotate-3 blur-xl" />
        <div className="absolute bottom-[-120px] -left-16 w-[140%] h-44 bg-gradient-to-r from-transparent via-blue-50/25 to-indigo-50/35 -rotate-2 blur-xl" />

        {/* Fine grain overlay for depth */}
        <div className="absolute inset-0 opacity-[0.18] mix-blend-soft-light bg-[radial-gradient(circle_at_1px_1px,#d5e2ff_0,transparent_1px)] bg-[length:18px_18px]" />

        {/* Base gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-blue-50/80 to-slate-50/75" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-slate-50/30 to-cyan-50/30" />
      </div>

      {/* Animations & custom utilities */}
      <style>{`
        @keyframes blob-elegant {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          33% {
            transform: translate3d(28px, -28px, 0) scale(1.06);
          }
          66% {
            transform: translate3d(-24px, 18px, 0) scale(0.94);
          }
        }

        .animate-blob-elegant {
          animation: blob-elegant 22s ease-in-out infinite;
          transform: translate3d(0, 0, 0);
          backface-visibility: hidden;
          perspective: 1000px;
        }

        .animation-delay-3000 {
          animation-delay: 3s;
        }

        .animation-delay-4500 {
          animation-delay: 4.5s;
        }

        .animation-delay-6000 {
          animation-delay: 6s;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-blob-elegant {
            animation: none;
          }
        }

        @media (max-width: 768px) {
          .animate-blob-elegant {
            animation-duration: 26s;
          }
        }
      `}</style>
    </>
  );
};

export default BackgroundBlob;
