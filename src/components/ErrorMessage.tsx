import React from "react";

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center gap-4 md:p-8 md:px-6">
      <div className="text-5xl mb-2 md:text-4xl">⚠️</div>
      <h3 className="text-gray-800 text-2xl font-semibold m-0 md:text-xl">Something went wrong</h3>
      <p className="text-gray-600 text-base m-0 max-w-md leading-relaxed md:text-sm">{message}</p>
      <button 
        className="bg-gray-800 text-white border-none py-3 px-6 rounded-md cursor-pointer text-base font-medium transition-colors duration-200 mt-2 hover:bg-gray-600 md:py-2.5 md:px-5 md:text-sm" 
        onClick={onRetry}
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorMessage;
