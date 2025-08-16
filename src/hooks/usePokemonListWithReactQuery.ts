import { useState, useMemo } from 'react';
import { ViewMode } from '../types/pokemon';
import { POKEMON_CONSTANTS } from '../constants/pokemon';
import { 
  usePokemonList, 
  useInfinitePokemonList, 
  useMultiplePokemonDetails 
} from './usePokemonQueries';
import { PokemonListResponse } from '../types/pokemon';

interface UsePokemonListWithReactQueryReturn {
  pokemon: any[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  hasMore: boolean;
  loadingMore: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  handleRetry: () => void;
  setCurrentPage: (page: number) => void;
}

export const usePokemonListWithReactQuery = (viewMode: ViewMode): UsePokemonListWithReactQueryReturn => {
  const [currentPage, setCurrentPage] = useState(1);
  const offset = (currentPage - 1) * POKEMON_CONSTANTS.ITEMS_PER_PAGE;

  const paginationQuery = usePokemonList(POKEMON_CONSTANTS.ITEMS_PER_PAGE, offset);

  const infiniteQuery = useInfinitePokemonList();

  const result = useMemo(() => {
    if (viewMode === 'pagination') {
      const { data: listData, isLoading, error, refetch } = paginationQuery;

      return {
        pokemon: listData?.results || [],
        loading: isLoading,
        error: error ? 'Failed to load Pokémon. Please try again.' : null,
        currentPage,
        totalPages: listData ? Math.ceil(listData.count / POKEMON_CONSTANTS.ITEMS_PER_PAGE) : 0,
        hasMore: false,
        loadingMore: false,
        fetchNextPage: () => {},
        isFetchingNextPage: false,
        handleRetry: () => {
          refetch();
        },
        setCurrentPage,
      };
    } else {
      const { 
        data, 
        isLoading, 
        error, 
        fetchNextPage, 
        isFetchingNextPage, 
        hasNextPage,
        refetch 
      } = infiniteQuery;

      const allPokemon = data?.pages.flatMap((page: PokemonListResponse) => page.results) || [];
      
      return {
        pokemon: allPokemon,
        loading: isLoading,
        error: error ? 'Failed to load Pokémon. Please try again.' : null,
        currentPage: 1,
        totalPages: 0,
        hasMore: !!hasNextPage,
        loadingMore: isFetchingNextPage,
        fetchNextPage,
        isFetchingNextPage,
        handleRetry: () => {
          refetch();
        },
        setCurrentPage,
      };
    }
  }, [viewMode, currentPage, paginationQuery, infiniteQuery]);

  return result;
};
