import React from "react";
import PokemonCard from "../components/PokemonCard";
import Pagination from "../components/Pagination";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { usePokemonListWithReactQuery } from "../hooks/usePokemonListWithReactQuery";
import { useViewMode } from "../context/ViewModeContext";
import { cn } from "../utils/cn";

const PokemonList: React.FC = () => {
  const { viewMode, setViewMode } = useViewMode();
  const {
    pokemon,
    loading,
    error,
    currentPage,
    totalPages,
    hasMore,
    loadingMore,
    fetchNextPage,
    handleRetry,
    setCurrentPage,
  } = usePokemonListWithReactQuery(viewMode);

  const handleViewModeChangeWrapper = (mode: 'pagination' | 'loadMore') => {
    setViewMode(mode);
    setCurrentPage(1);
  };

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      fetchNextPage();
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return <LoadingSpinner message="Loading Pokémon..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  return (
    <div className="max-w-7xl mx-auto p-6 min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 md:p-4">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-white m-0 mb-2 flex items-center justify-center gap-3 md:text-4xl sm:text-3xl">
          <span className="text-4xl md:text-3xl sm:text-2xl">⚡</span>
          Pokédex
        </h1>
        <p className="text-lg text-white/90 m-0 mb-8 font-normal md:text-base sm:text-sm">
          Discover and explore Pokemon with{" "}
          {viewMode === "pagination" ? "page controls" : "infinite scroll"}
        </p>

        <div className="flex justify-center gap-4 mb-8 flex-col md:flex-row md:items-center md:gap-3">
          <button
            className={cn(
              "bg-white text-gray-800 border-2 border-gray-800 py-3 px-6 rounded-lg cursor-pointer text-base font-semibold transition-all duration-200 hover:bg-gray-50 md:w-48 sm:w-44 sm:py-2.5 sm:px-5 sm:text-sm",
              viewMode === "pagination" && "!bg-gray-800 text-white"
            )}
            onClick={() => handleViewModeChangeWrapper("pagination")}
          >
            Page Controls
          </button>
          <button
            className={cn(
              "bg-white text-gray-800 border-2 border-gray-800 py-3 px-6 rounded-lg cursor-pointer text-base font-semibold transition-all duration-200 hover:bg-gray-50 md:w-48 sm:w-44 sm:py-2.5 sm:px-5 sm:text-sm",
              viewMode === "loadMore" && "!bg-gray-800 text-white"
            )}
            onClick={() => handleViewModeChangeWrapper("loadMore")}
          >
            Infinite Scroll
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-10 md:gap-4 sm:gap-3">
        {pokemon.map((pokemon: any) => (
          <PokemonCard key={pokemon.name} pokemon={pokemon} />
        ))}
      </div>

      {viewMode === "pagination" && (
        <div className="text-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
          <p className="text-white text-base font-medium mt-4 mb-0">
            Page {currentPage} of {totalPages} ({pokemon.length} Pokemon shown)
          </p>
        </div>
      )}

      {viewMode === "loadMore" && (
        <div className="text-center mt-8">
          {loadingMore && <LoadingSpinner message="Loading more Pokemon..." />}
          {!loadingMore && hasMore && (
            <button 
              className="bg-gray-800 text-white border-none py-4 px-8 rounded-lg cursor-pointer text-lg font-semibold transition-colors duration-200 mb-4 hover:bg-gray-600" 
              onClick={handleLoadMore}
            >
              Load More
            </button>
          )}
          {!hasMore && pokemon.length > 0 && (
            <p className="text-white text-base font-medium my-4">No more Pokemon to load</p>
          )}
          <p className="text-white/80 text-sm mt-2 mb-0">Showing {pokemon.length} Pokemon</p>
        </div>
      )}
    </div>
  );
};

export default PokemonList;
