import React from "react";
import { motion } from "framer-motion";

const StepIndicator = ({ step, totalSteps = 2 }) => {
  return (
    <div className="flex items-center justify-center gap-6 mb-6">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const isActive = step === index + 1;
        const isCompleted = step > index + 1;

        return (
          <div key={index} className="flex items-center">
            {/* Cercle */}
            <motion.div
              layout
              initial={{ scale: 0 }}
              animate={{ scale: isActive ? 1.3 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`w-6 h-6 rounded-full border-2 ${
                isActive
                  ? "bg-emerald-500 border-emerald-500"
                  : isCompleted
                  ? "bg-emerald-300 border-emerald-300"
                  : "bg-gray-300 border-gray-300"
              }`}
            />
            {/* Ligne sauf pour le dernier cercle */}
            {index !== totalSteps - 1 && (
              <div
                className={`flex-1 h-1 ${
                  step > index + 1 ? "bg-emerald-500" : "bg-gray-300"
                } transition-all`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;
