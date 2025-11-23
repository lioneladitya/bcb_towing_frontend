import React from "react";

const BackgroundBlob = () => {
  return (
    <>
      {/* Subtle but Attractive Gradient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Base Gradient - Soft */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30" />
        
        {/* Subtle Blurred Circles - More Visual Interest */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-200/15 rounded-full blur-3xl animate-blob-subtle" />
        <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] bg-cyan-200/12 rounded-full blur-3xl animate-blob-subtle animation-delay-2000" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 bg-indigo-200/10 rounded-full blur-3xl animate-blob-subtle animation-delay-4000" />
        <div className="absolute bottom-1/3 -left-32 w-72 h-72 bg-purple-200/10 rounded-full blur-3xl animate-blob-subtle animation-delay-3000" />
        
        {/* Center Glow - Very Soft */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-white/60 via-blue-50/30 to-transparent rounded-full blur-3xl" />
        
        {/* Radial Gradients - Subtle Depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_25%,rgba(59,130,246,0.06),transparent_50%),radial-gradient(ellipse_at_75%_75%,rgba(14,165,233,0.05),transparent_50%)]" />
        
        {/* Dot Pattern - Very Subtle */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(59, 130, 246) 1px, transparent 0)',
            backgroundSize: '48px 48px'
          }}
        />
        
        {/* Soft Vignette */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-50/30 to-transparent" />
      </div>

      {/* Very Subtle Animations */}
      <style>{`
        @keyframes blob-subtle {
          0%, 100% {
            transform: translate(0, 0);
          }
          33% {
            transform: translate(20px, -20px);
          }
          66% {
            transform: translate(-15px, 15px);
          }
        }

        .animate-blob-subtle {
          animation: blob-subtle 25s ease-in-out infinite;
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

        @media (prefers-reduced-motion: reduce) {
          .animate-blob-subtle {
            animation: none;
          }
        }
      `}</style>
    </>
  );
};

export default BackgroundBlob;
