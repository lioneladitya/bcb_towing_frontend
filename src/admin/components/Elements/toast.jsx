// src/components/Toast.jsx
import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

const Toast = ({ type = 'success', message, onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const config = {
    success: {
      icon: CheckCircle,
      color: 'bg-green-500',
      borderColor: 'border-green-600',
    },
    error: {
      icon: XCircle,
      color: 'bg-red-500',
      borderColor: 'border-red-600',
    },
    warning: {
      icon: AlertCircle,
      color: 'bg-orange-500',
      borderColor: 'border-orange-600',
    },
  };

  const { icon: Icon, color, borderColor } = config[type];

  return (
    <div className="fixed top-4 right-4 z-[100] animate-slide-in">
      <div className={`${color} ${borderColor} border-l-4 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 min-w-[300px]`}>
        <Icon className="w-6 h-6 flex-shrink-0" />
        <p className="flex-1 font-medium">{message}</p>
        <button
          onClick={onClose}
          className="hover:bg-white/20 rounded p-1 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
