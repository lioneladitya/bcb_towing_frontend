// src/components/Elements/Alert/Alert.jsx
import React, { useEffect, useState } from "react";

const Alert = ({
  type = "info",
  title = "",
  message = "",
  duration = 5000,
  onClose,
  show = true,
}) => {
  const [isVisible, setIsVisible] = useState(show);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    setIsVisible(show);
    if (show && duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      setIsExiting(false);
      if (onClose) onClose();
    }, 300);
  };

  if (!isVisible) return null;

  const styles = {
    success: {
      bg: "from-emerald-50 to-green-50",
      border: "border-emerald-200",
      icon: "text-emerald-600",
      iconBg: "bg-emerald-100",
      title: "text-emerald-800",
      message: "text-emerald-700",
      svg: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M5 13l4 4L19 7"
        />
      ),
    },
    error: {
      bg: "from-red-50 to-rose-50",
      border: "border-red-200",
      icon: "text-red-600",
      iconBg: "bg-red-100",
      title: "text-red-800",
      message: "text-red-700",
      svg: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M6 18L18 6M6 6l12 12"
        />
      ),
    },
    warning: {
      bg: "from-amber-50 to-yellow-50",
      border: "border-amber-200",
      icon: "text-amber-600",
      iconBg: "bg-amber-100",
      title: "text-amber-800",
      message: "text-amber-700",
      svg: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      ),
    },
    info: {
      bg: "from-blue-50 to-cyan-50",
      border: "border-blue-200",
      icon: "text-blue-600",
      iconBg: "bg-blue-100",
      title: "text-blue-800",
      message: "text-blue-700",
      svg: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      ),
    },
  };

  const style = styles[type] || styles.info;

  return (
    <>
      {/* Backdrop (solid, no blur) */}
      <div
        className={`
          fixed inset-0 z-50
          transition-opacity duration-300
          ${isExiting ? "opacity-0" : "opacity-100"}
        `}
        style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        onClick={handleClose}
      />

      {/* Alert Container (centered) */}
      <div
        className={`
          fixed inset-0 z-50 flex items-center justify-center p-4
          pointer-events-none
        `}
      >
        <div
          className={`
            max-w-md w-full pointer-events-auto
            transform transition-all duration-300 ease-out
            ${isExiting ? "scale-90 opacity-0" : "scale-100 opacity-100"}
          `}
        >
          <div
            className={`
              p-6 rounded-2xl shadow-2xl border-2
              bg-gradient-to-br ${style.bg} ${style.border}
            `}
          >
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div
                className={`
                  flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center
                  ${style.iconBg}
                `}
              >
                <svg
                  className={`w-6 h-6 ${style.icon}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {style.svg}
                </svg>
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                {title && (
                  <h4 className={`font-bold text-lg mb-2 ${style.title}`}>
                    {title}
                  </h4>
                )}
                {message && (
                  <p className={`text-sm leading-relaxed ${style.message}`}>
                    {message}
                  </p>
                )}
              </div>

              {/* Close button */}
              <button
                onClick={handleClose}
                className={`
                  flex-shrink-0 w-8 h-8 rounded-full
                  flex items-center justify-center
                  ${style.iconBg} ${style.icon}
                  hover:opacity-70 transition-opacity
                `}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Progress bar */}
            {duration > 0 && (
              <div className="mt-4 h-1.5 bg-white/30 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    type === "success"
                      ? "bg-emerald-500"
                      : type === "error"
                      ? "bg-red-500"
                      : type === "warning"
                      ? "bg-amber-500"
                      : "bg-blue-500"
                  }`}
                  style={{
                    animation: `shrink ${duration}ms linear`,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </>
  );
};

export default Alert;
