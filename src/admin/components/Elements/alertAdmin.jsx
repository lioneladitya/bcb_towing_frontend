// src/admin/components/Elements/alertAdmin.jsx
import React, { useEffect, useState } from "react";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";

const Alert = ({
  type = "info",
  message,
  onClose,
  autoDismiss = true,
  duration = 5000,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  const types = {
    success: {
      bg: "bg-gradient-to-r from-green-50 to-emerald-50",
      border: "border-green-300",
      text: "text-green-900",
      icon: CheckCircle,
      iconColor: "text-green-600",
      progressBar: "bg-green-500",
    },
    error: {
      bg: "bg-gradient-to-r from-red-50 to-rose-50",
      border: "border-red-300",
      text: "text-red-900",
      icon: AlertCircle,
      iconColor: "text-red-600",
      progressBar: "bg-red-500",
    },
    warning: {
      bg: "bg-gradient-to-r from-yellow-50 to-amber-50",
      border: "border-yellow-300",
      text: "text-yellow-900",
      icon: AlertTriangle,
      iconColor: "text-yellow-600",
      progressBar: "bg-yellow-500",
    },
    info: {
      bg: "bg-gradient-to-r from-blue-50 to-cyan-50",
      border: "border-blue-300",
      text: "text-blue-900",
      icon: Info,
      iconColor: "text-blue-600",
      progressBar: "bg-blue-500",
    },
  };

  const config = types[type];
  const Icon = config.icon;

  useEffect(() => {
    if (autoDismiss && onClose) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev - (100 / (duration / 50));
          if (newProgress <= 0) {
            clearInterval(interval);
            return 0;
          }
          return newProgress;
        });
      }, 50);

      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300); // delay untuk animasi keluar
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
    }, 300);
  };

  return (
    <div
      className={`relative ${config.bg} ${config.border} border rounded-xl shadow-lg overflow-hidden transition-all duration-300 ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
    >
      {/* Progress Bar */}
      {autoDismiss && onClose && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-200">
          <div
            className={`h-full ${config.progressBar} transition-all duration-75 ease-linear`}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <div className="p-4 flex items-start gap-3 pt-5">
        {/* Icon with animation */}
        <div
          className={`${config.iconColor} flex-shrink-0 mt-0.5 animate-in fade-in zoom-in duration-300`}
        >
          <Icon className="w-5 h-5" />
        </div>

        {/* Message */}
        <div className="flex-1 min-w-0">
          <p className={`${config.text} text-sm font-medium leading-relaxed`}>
            {message}
          </p>
        </div>

        {/* Close button */}
        {onClose && (
          <button
            onClick={handleClose}
            className={`${config.text} hover:opacity-70 transition-all duration-200 flex-shrink-0 p-1 hover:bg-white/50 rounded-lg`}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
