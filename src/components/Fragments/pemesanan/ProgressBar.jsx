// src/components/Fragments/pemesanan/ProgressBar.jsx
import React from "react";

const ProgressBar = ({ step, stepLabels }) => {
  const progress = ((step - 1) / (stepLabels.length - 1)) * 100;
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between">
        {stepLabels.map((label, index) => (
          <React.Fragment key={label}>
            <div className="flex flex-col items-center relative">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl transition-all duration-300 ${
                  step >= index + 1
                    ? "bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg scale-110"
                    : "bg-white text-gray-400 border-2 border-gray-200"
                }`}
              >
                {step > index + 1 ? "✓" : index + 1}
              </div>
              <div className={`mt-4 text-xs font-semibold text-center max-w-[100px] transition-all duration-300 ${
                step >= index + 1 ? "text-orange-600" : "text-gray-400"
              }`}>
                {label}
              </div>
            </div>
            {index < stepLabels.length - 1 && (
              <div className="flex-1 mx-3 mb-8">
                <div className={`h-2 rounded-full transition-all duration-500 ${
                  step > index + 1 ? "bg-gradient-to-r from-orange-500 to-red-500" : "bg-gray-200"
                }`} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
