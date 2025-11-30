// src/admin/components/Fragments/order/ConfirmDialog.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X, Trash2, Check } from "lucide-react";

const ConfirmDialog = ({
  title = "Konfirmasi",
  message = "Apakah Anda yakin?",
  onConfirm,
  onCancel,
  loading = false,
  confirmText = "Ya, Lanjutkan",
  cancelText = "Batal",
  type = "danger", // 'danger', 'warning', 'info', 'success'
}) => {
  // Color mapping based on type
  const typeStyles = {
    danger: {
      gradient: "from-red-500 to-pink-500",
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-800",
      icon: <AlertTriangle className="w-8 h-8 text-white" />,
      buttonGradient: "from-red-500 to-pink-500",
    },
    warning: {
      gradient: "from-yellow-500 to-orange-500",
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      text: "text-yellow-800",
      icon: <AlertTriangle className="w-8 h-8 text-white" />,
      buttonGradient: "from-yellow-500 to-orange-500",
    },
    info: {
      gradient: "from-blue-500 to-cyan-500",
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-800",
      icon: <AlertTriangle className="w-8 h-8 text-white" />,
      buttonGradient: "from-blue-500 to-cyan-500",
    },
    success: {
      gradient: "from-green-500 to-emerald-500",
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-800",
      icon: <Check className="w-8 h-8 text-white" />,
      buttonGradient: "from-green-500 to-emerald-500",
    },
  };

  const style = typeStyles[type] || typeStyles.danger;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => !loading && onCancel()}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className={`bg-gradient-to-r ${style.gradient} p-6`}>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                {style.icon}
              </div>
              <div className="flex-1">
                <h3
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {title}
                </h3>
                <p
                  className="text-white/90 text-sm mt-1"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Mohon konfirmasi tindakan Anda
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <p
              className="text-gray-700 text-base leading-relaxed"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {message}
            </p>
            
            {type === "danger" && (
              <div className={`mt-4 p-4 ${style.bg} border-2 ${style.border} rounded-xl`}>
                <p
                  className={`text-sm font-semibold ${style.text} flex items-center gap-2`}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <AlertTriangle className="w-4 h-4" />
                  Tindakan ini tidak dapat dibatalkan!
                </p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="p-6 bg-gray-50 border-t border-gray-200 flex gap-3">
            <motion.button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="flex-1 px-5 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              <X className="w-5 h-5 inline mr-2" />
              {cancelText}
            </motion.button>
            <motion.button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className={`flex-1 px-5 py-3 bg-gradient-to-r ${style.buttonGradient} text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent inline-block mr-2"></div>
                  Memproses...
                </>
              ) : (
                <>
                  {type === "danger" ? (
                    <Trash2 className="w-5 h-5 inline mr-2" />
                  ) : (
                    <Check className="w-5 h-5 inline mr-2" />
                  )}
                  {confirmText}
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ConfirmDialog;
