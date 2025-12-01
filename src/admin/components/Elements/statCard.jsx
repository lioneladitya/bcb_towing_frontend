// src/admin/components/Elements/statCard.jsx
import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { motion } from "framer-motion";

const StatCard = ({
  icon: Icon,
  label,
  value,
  trend, // "up" | "down" | "neutral" | null
  trendValue, // Opsional - angka persentase (bisa null/undefined)
  gradient = "from-blue-600 to-cyan-500",
  bgGradient = "from-blue-50 to-cyan-50",
  showTrend = false, // ✅ Toggle untuk show/hide trend
  trendLabel = "vs bulan lalu", // ✅ Customizable label
}) => {
  const isPositive = trend === "up";
  const isNegative = trend === "down";
  const isNeutral = trend === "neutral";

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.2 }}
      className={`group relative bg-gradient-to-br ${bgGradient} rounded-2xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden cursor-pointer`}
    >
      {/* ✨ Decorative background pattern */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/40 rounded-full blur-3xl"></div>
        <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-white/40 rounded-full blur-3xl"></div>
      </div>

      <div className="relative flex items-start justify-between">
        {/* Content */}
        <div className="flex-1">
          <p
            className="text-gray-600 text-xs font-bold uppercase tracking-wider mb-3"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {label}
          </p>
          
          <motion.h3
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="text-4xl font-extrabold text-gray-900 mb-4 group-hover:scale-105 transition-transform duration-300 tabular-nums"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {value}
          </motion.h3>

          {/* ✅ Trend - Hanya tampil jika showTrend = true */}
          {showTrend && trendValue && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2"
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold ${
                  isPositive
                    ? "bg-green-100 text-green-700"
                    : isNegative
                    ? "bg-red-100 text-red-700"
                    : "bg-gray-100 text-gray-700"
                }`}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {isPositive ? (
                  <TrendingUp className="w-3.5 h-3.5" strokeWidth={2.5} />
                ) : isNegative ? (
                  <TrendingDown className="w-3.5 h-3.5" strokeWidth={2.5} />
                ) : (
                  <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
                )}
                <span>{trendValue}%</span>
              </div>
              <span
                className="text-xs text-gray-500 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {trendLabel}
              </span>
            </motion.div>
          )}

          {/* ✅ Alternative: Simple badge tanpa comparison */}
          {!showTrend && trend && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${
                isPositive
                  ? "bg-green-100 text-green-700"
                  : isNegative
                  ? "bg-red-100 text-red-700"
                  : "bg-blue-100 text-blue-700"
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {isPositive && "🔥 Trending Up"}
              {isNegative && "📉 Trending Down"}
              {isNeutral && "📊 Stable"}
            </motion.div>
          )}
        </div>

        {/* ✨ Icon with animations */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 6 }}
          transition={{ duration: 0.3 }}
          className={`relative w-16 h-16 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-xl group-hover:shadow-blue-500/40 transition-all duration-300`}
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon
              className="w-7 h-7 text-white relative z-10"
              strokeWidth={2.5}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* ✨ Bottom shine effect */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent origin-center"
      />
    </motion.div>
  );
};

export default StatCard;
