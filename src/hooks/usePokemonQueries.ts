import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { pokemonApi } from '../services/pokemonApi';
import { POKEMON_CONSTANTS } from '../constants/pokemon';

export const pokemonKeys = {
  all: ['pokemon'] as const,
  lists: () => [...pokemonKeys.all, 'list'] as const,
  list: (filters: { limit: number; offset: number }) => [...pokemonKeys.lists(), filters] as const,
  details: () => [...pokemonKeys.all, 'detail'] as const,
  detail: (id: string) => [...pokemonKeys.details(), id] as const,
};

export const usePokemonList = (limit: number, offset: number) => {
  return useQuery({
    queryKey: pokemonKeys.list({ limit, offset }),
    queryFn: () => pokemonApi.getPokemonList(limit, offset),
    staleTime: 5 * 60 * 1000,
  });
};

export const usePokemonDetail = (id: string | undefined) => {
  return useQuery({
    queryKey: pokemonKeys.detail(id || ''),
    queryFn: () => pokemonApi.getPokemonDetails(id!),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  });
};

export const useInfinitePokemonList = () => {
  return useInfiniteQuery({
    queryKey: pokemonKeys.lists(),
    queryFn: ({ pageParam }) => 
      pokemonApi.getPokemonList(POKEMON_CONSTANTS.ITEMS_PER_PAGE, pageParam as number),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const nextOffset = allPages.length * POKEMON_CONSTANTS.ITEMS_PER_PAGE;
      return lastPage.next ? nextOffset : undefined;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useMultiplePokemonDetails = (pokemonList: { name: string; url: string }[]) => {
  return useQuery({
    queryKey: [...pokemonKeys.details(), 'multiple', pokemonList.map(p => p.name)],
    queryFn: () => pokemonApi.getMultiplePokemonDetails(pokemonList),
    enabled: pokemonList.length > 0,
    staleTime: 5 * 60 * 1000,
  });
};
