// src/components/Fragments/pemesanan/ProgressBar.jsx
import React from "react";

const ProgressBar = ({ step, stepLabels }) => {
  return (
    <div className="mb-8 md:mb-16 px-2 md:px-4">
      {/* Progress Line Container */}
      <div className="relative flex items-center justify-between">
        {/* Background Line */}
        <div className="absolute top-6 md:top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100">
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
                    relative w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center
                    font-semibold text-base md:text-lg transition-all duration-500
                    ${isCompleted 
                      ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-200" 
                      : isActive
                      ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-xl shadow-blue-300 ring-2 md:ring-4 ring-blue-100"
                      : "bg-white text-gray-300 border-2 border-gray-200 shadow-sm"
                    }
                  `}
                >
                  {isCompleted ? (
                    <svg 
                      className="w-5 h-5 md:w-7 md:h-7" 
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
                    <span className="text-sm md:text-lg">{index + 1}</span>
                  )}
                </div>
              </div>

              {/* Label - Hide on smallest screens, show abbreviated on mobile */}
              <div 
                className={`
                  mt-3 md:mt-5 text-[10px] md:text-sm font-medium text-center 
                  max-w-[60px] md:max-w-[110px] 
                  transition-all duration-500 leading-tight
                  ${isActive 
                    ? "text-blue-700" 
                    : "text-gray-400"
                  }
                `}
              >
                {/* Show short label on mobile, full on desktop */}
                <span className="hidden md:inline">{label}</span>
                <span className="md:hidden">
                  {label.split(' ')[0]}
                </span>
              </div>

              {/* Active Dot Indicator */}
              {isCurrent && (
                <div className="absolute -bottom-1 md:-bottom-2 w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-blue-500 animate-pulse" />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile Step Indicator - Shows current step info */}
      <div className="mt-6 md:hidden">
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-blue-600 font-medium">Langkah {step} dari {stepLabels.length}</div>
              <div className="text-sm font-semibold text-blue-900 mt-0.5">{stepLabels[step - 1]}</div>
            </div>
            <div className="text-2xl font-bold text-blue-600">{step}/{stepLabels.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
