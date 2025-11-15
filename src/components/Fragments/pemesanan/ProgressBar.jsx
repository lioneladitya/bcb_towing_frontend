// src/components/Fragments/pemesanan/ProgressBar.jsx
import React from "react";

const ProgressBar = ({ step, stepLabels }) => {
  return (
    <div className="mb-16 px-4">
      {/* Progress Line Container */}
      <div className="relative flex items-center justify-between">
        {/* Background Line */}
        <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100">
          <div 
            className="h-full bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 transition-all duration-700 ease-out shadow-sm"
            style={{ 
              width: `${((step - 1) / (stepLabels.length - 1)) * 100}%` 
            }}
          />
        </div>

        {/* Step Circles */}
        {stepLabels.map((label, index) => {
          const isActive = step >= index + 1;
          const isCompleted = step > index + 1;
          const isCurrent = step === index + 1;

          return (
            <div 
              key={label} 
              className="relative flex flex-col items-center z-10"
              style={{ flex: index === 0 || index === stepLabels.length - 1 ? '0 0 auto' : '1' }}
            >
              {/* Circle */}
              <div className="relative">
                {/* Outer Ring (for current step) */}
                {isCurrent && (
                  <div className="absolute inset-0 rounded-full bg-blue-500 opacity-20 animate-ping" />
                )}
                
                <div
                  className={`
                    relative w-16 h-16 rounded-full flex items-center justify-center
                    font-semibold text-lg transition-all duration-500
                    ${isCompleted 
                      ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-200" 
                      : isActive
                      ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-xl shadow-blue-300 ring-4 ring-blue-100"
                      : "bg-white text-gray-300 border-2 border-gray-200 shadow-sm"
                    }
                  `}
                >
                  {isCompleted ? (
                    <svg 
                      className="w-7 h-7" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={3} 
                        d="M5 13l4 4L19 7" 
                      />
                    </svg>
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
              </div>

              {/* Label */}
              <div 
                className={`
                  mt-5 text-sm font-medium text-center max-w-[110px] 
                  transition-all duration-500 leading-tight
                  ${isActive 
                    ? "text-blue-700" 
                    : "text-gray-400"
                  }
                `}
              >
                {label}
              </div>

              {/* Active Dot Indicator */}
              {isCurrent && (
                <div className="absolute -bottom-2 w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;
