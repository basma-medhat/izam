export const POKEMON_CONSTANTS = {
  ITEMS_PER_PAGE: 20,
  MAX_VISIBLE_PAGES: 5,
  MAX_STAT_VALUE: 255,
  DEFAULT_IMAGE: "/placeholder-pokemon.png",
} as const;

export const TYPE_COLORS: { [key: string]: string } = {
  normal: "#A8A878",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#F8D030",
  grass: "#78C850",
  ice: "#98D8D8",
  fighting: "#C03028",
  poison: "#A040A0",
  ground: "#E0C068",
  flying: "#A890F0",
  psychic: "#F85888",
  bug: "#A8B820",
  rock: "#B8A038",
  ghost: "#705898",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#B8B8D0",
  fairy: "#EE99AC",
} as const;

export const API_ENDPOINTS = {
  POKEMON_LIST: "https://pokeapi.co/api/v2/pokemon",
  POKEMON_DETAIL: "https://pokeapi.co/api/v2/pokemon",
} as const;
