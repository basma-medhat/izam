import React from "react";
import { cn } from "../utils/cn";
import { getVisiblePages } from "../utils/pagination";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <div className="flex items-center justify-center gap-4 my-8 flex-wrap md:gap-3 flex-col md:flex-row sm:gap-4">
      <button
        className="bg-gray-800 text-white border-none py-2 px-4 rounded-md cursor-pointer text-sm font-medium transition-colors duration-200 hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed md:py-1.5 md:px-3 md:text-xs sm:order-1"
        onClick={handlePrevious}
        disabled={currentPage === 1}
      >
        &lt; Previous
      </button>

      <div className="flex items-center gap-2 md:gap-1 sm:order-2">
        {visiblePages.map((page, index) => (
          <React.Fragment key={index}>
            {page === "..." ? (
              <span className="text-gray-600 font-medium px-2">...</span>
            ) : (
              <button
                className={cn(
                  "bg-white text-gray-800 border border-gray-300 py-2 px-3 rounded-md cursor-pointer text-sm font-medium min-w-10 transition-all duration-200 hover:bg-gray-50 hover:border-gray-400 md:py-1.5 md:px-2.5 md:min-w-9 md:text-xs",
                  currentPage === page && "!bg-gray-800 text-white border-gray-800"
                )}
                onClick={() => onPageChange(page as number)}
              >
                {page}
              </button>
            )}
          </React.Fragment>
        ))}
      </div>

      <button
        className="bg-gray-800 text-white border-none py-2 px-4 rounded-md cursor-pointer text-sm font-medium transition-colors duration-200 hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed md:py-1.5 md:px-3 md:text-xs sm:order-3"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        Next &gt;
      </button>
    </div>
  );
};

export default Pagination;
