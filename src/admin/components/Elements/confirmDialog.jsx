// src/components/ConfirmDialog.jsx
import React from "react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";

const ConfirmDialog = ({
  title,
  message,
  onConfirm,
  onCancel,
  // tambahan props
  variant = "danger", // 'danger' | 'success' | 'info'
  confirmText = "Ya, Hapus!",
  cancelText = "Batal",
}) => {
  const isDanger = variant === "danger";
  const isSuccess = variant === "success";

  const iconBgClass = isDanger
    ? "bg-red-100 text-red-600"
    : isSuccess
    ? "bg-green-100 text-green-600"
    : "bg-blue-100 text-blue-600";

  const confirmBtnClass = isDanger
    ? "bg-red-600 hover:bg-red-700"
    : isSuccess
    ? "bg-green-600 hover:bg-green-700"
    : "bg-blue-600 hover:bg-blue-700";

  const Icon = isSuccess ? CheckCircle2 : AlertTriangle;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${iconBgClass}`}>
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          </div>
          <button
            onClick={onCancel}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-gray-600">{message}</p>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 px-4 py-2.5 text-white rounded-lg font-semibold transition-colors ${confirmBtnClass}`}
          >
            {confirmText}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in { animation: scale-in 0.2s ease-out; }
      `}</style>
    </div>
  );
};

export default ConfirmDialog;
