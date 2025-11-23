import React from "react";

const BackgroundBlob = () => {
  return (
    <>
      {/* Lightweight Subtle Gradient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Simple Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/50" />

        {/* Only 4 Blurred Circles - Very Subtle */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-200/10 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute -bottom-40 -right-40 w-[420px] h-[420px] bg-cyan-200/8 rounded-full blur-3xl animate-float-slow animation-delay-2000" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 bg-indigo-200/7 rounded-full blur-3xl animate-float-slow animation-delay-4000" />
        <div className="absolute bottom-1/3 -left-32 w-72 h-72 bg-purple-200/7 rounded-full blur-3xl animate-float-slow animation-delay-3000" />

        {/* Subtle Radial Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_25%,rgba(59,130,246,0.04),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_75%,rgba(14,165,233,0.03),transparent_50%)]" />

        {/* Very Subtle Dot Pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgb(59, 130, 246) 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Minimal Vignette */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-50/20 to-transparent" />
      </div>

      {/* Very Slow Animations - Lightweight */}
      <style>{`
        @keyframes float-slow {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(15px, -15px);
          }
        }

        .animate-float-slow {
          animation: float-slow 30s ease-in-out infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-3000 {
          animation-delay: 3s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        /* Remove animations on low-end devices */
        @media (prefers-reduced-motion: reduce) {
          .animate-float-slow {
            animation: none;
          }
        }
      `}</style>
    </>
  );
};

export default BackgroundBlob;
