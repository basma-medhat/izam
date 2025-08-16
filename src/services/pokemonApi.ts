import axios from 'axios';
import { Pokemon, PokemonListResponse } from '../types/pokemon';
import { API_ENDPOINTS } from '../constants/pokemon';

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

export const pokemonApi = {
  async getPokemonList(limit: number, offset: number): Promise<PokemonListResponse> {
    try {
      const response = await api.get(`${API_ENDPOINTS.POKEMON_LIST}`, {
        params: { limit, offset },
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch Pokemon list');
    }
  },

  async getPokemonDetails(id: string): Promise<Pokemon> {
    try {
      const response = await api.get(`${API_ENDPOINTS.POKEMON_DETAIL}/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch Pokemon details');
    }
  },

  async getMultiplePokemonDetails(pokemonList: { name: string; url: string }[]): Promise<Pokemon[]> {
    try {
      const promises = pokemonList.map((pokemon) => {
        const id = pokemon.url.split('/').slice(-2)[0];
        return this.getPokemonDetails(id);
      });

      const results = await Promise.allSettled(promises);
      
      return results
        .filter((result): result is PromiseFulfilledResult<Pokemon> => 
          result.status === 'fulfilled'
        )
        .map(result => result.value);
    } catch (error) {
      throw new Error('Failed to fetch multiple Pokemon details');
    }
  },
};
