// src/admin/components/Elements/alertAdmin.jsx
import React, { useEffect, useState } from "react";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";

const Alert = ({
  type = "info",
  message,
  onClose,
  autoDismiss = true,
  duration = 3000,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  const types = {
    success: {
      gradient: "from-emerald-500 via-green-500 to-teal-500",
      iconBg: "from-emerald-50 to-green-50",
      iconColor: "text-emerald-600",
      textColor: "text-gray-800",
      progressBar: "from-emerald-500 to-green-500",
      icon: CheckCircle,
      shadow: "shadow-emerald-500/20",
    },
    error: {
      gradient: "from-rose-500 via-red-500 to-pink-500",
      iconBg: "from-rose-50 to-red-50",
      iconColor: "text-rose-600",
      textColor: "text-gray-800",
      progressBar: "from-rose-500 to-red-500",
      icon: AlertCircle,
      shadow: "shadow-rose-500/20",
    },
    warning: {
      gradient: "from-amber-500 via-yellow-500 to-orange-500",
      iconBg: "from-amber-50 to-yellow-50",
      iconColor: "text-amber-600",
      textColor: "text-gray-800",
      progressBar: "from-amber-500 to-yellow-500",
      icon: AlertTriangle,
      shadow: "shadow-amber-500/20",
    },
    info: {
      gradient: "from-blue-500 via-indigo-500 to-purple-500",
      iconBg: "from-blue-50 to-indigo-50",
      iconColor: "text-blue-600",
      textColor: "text-gray-800",
      progressBar: "from-blue-500 to-indigo-500",
      icon: Info,
      shadow: "shadow-blue-500/20",
    },
  };

  const config = types[type];
  const Icon = config.icon;

  useEffect(() => {
    if (autoDismiss && onClose) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          const decrement = 100 / (duration / 50);
          const newProgress = prev - decrement;
          if (newProgress <= 0) {
            clearInterval(interval);
            return 0;
          }
          return newProgress;
        });
      }, 50);

      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 400);
      }, duration);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [autoDismiss, duration, onClose]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      if (onClose) onClose();
    }, 400);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop tanpa blur */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-400 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        onClick={handleClose}
      />

      {/* Alert Container */}
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
        <div
          className={`bg-white rounded-3xl ${config.shadow} shadow-2xl overflow-hidden w-full max-w-md pointer-events-auto transform transition-all duration-400 ${
            isVisible
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-90 -translate-y-4"
          }`}
        >
          {/* Progress Bar dengan gradient */}
          {autoDismiss && onClose && (
            <div className="absolute top-0 left-0 w-full h-1 bg-gray-100/50 overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${config.progressBar} transition-all duration-50 ease-linear shadow-lg`}
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          {/* Gradient Header Bar */}
          <div className={`h-2 bg-gradient-to-r ${config.gradient}`} />

          <div className="p-8 pt-6">
            {/* Icon dengan gradient background */}
            <div className="flex justify-center mb-5">
              <div className={`bg-gradient-to-br ${config.iconBg} p-4 rounded-2xl shadow-lg ring-4 ring-white/50`}>
                <Icon className={`w-10 h-10 ${config.iconColor}`} />
              </div>
            </div>

            {/* Content */}
            <div className="text-center space-y-2">
              <h3
                className={`${config.textColor} text-xl font-bold tracking-tight`}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {type === "success" && "Berhasil!"}
                {type === "error" && "Terjadi Kesalahan"}
                {type === "warning" && "Perhatian"}
                {type === "info" && "Informasi"}
              </h3>
              <p
                className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {message}
              </p>
            </div>

            {/* Close button dengan hover effect */}
            {onClose && (
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-all duration-200 p-2 hover:bg-gray-100 rounded-xl group"
              >
                <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              </button>
            )}
          </div>

          {/* Decorative bottom gradient */}
          <div className={`h-1 bg-gradient-to-r ${config.gradient} opacity-20`} />
        </div>
      </div>
    </>
  );
};

export default Alert;
