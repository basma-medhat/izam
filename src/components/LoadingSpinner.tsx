import React from "react";

interface LoadingSpinnerProps {
  message?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = "Loading...",
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-10 gap-4">
      <div className="w-10 h-10 border-4 border-gray-200 border-t-gray-800 rounded-full animate-spin md:w-8 md:h-8 md:border-2"></div>
      <p className="text-gray-600 text-base font-medium m-0 md:text-sm">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
