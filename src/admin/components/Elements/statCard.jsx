// src/admin/components/Elements/statCard.jsx
import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

const StatCard = ({
  icon: Icon,
  label,
  value,
  trend,
  trendValue,
  gradient = "from-blue-600 to-cyan-500",
  bgGradient = "from-blue-50 to-cyan-50",
}) => {
  const isPositive = trend === "up";

  return (
    <div
      className={`group relative bg-gradient-to-br ${bgGradient} rounded-2xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden`}
    >
      {/* Decorative background pattern */}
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
          <h3 
            className="text-4xl font-extrabold text-gray-900 mb-4 group-hover:scale-105 transition-transform duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {value}
          </h3>
          
          {trendValue && (
            <div className="flex items-center gap-2">
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold ${
                  isPositive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {isPositive ? (
                  <TrendingUp className="w-3.5 h-3.5" strokeWidth={2.5} />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" strokeWidth={2.5} />
                )}
                <span>{trendValue}%</span>
              </div>
              <span 
                className="text-xs text-gray-500 font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                vs bulan lalu
              </span>
            </div>
          )}
        </div>

        {/* Icon */}
        <div
          className={`relative w-16 h-16 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-xl group-hover:shadow-blue-500/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <Icon className="w-7 h-7 text-white relative z-10 group-hover:scale-110 transition-transform duration-300" strokeWidth={2.5} />
        </div>
      </div>

      {/* Bottom shine effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
};

export default StatCard;
