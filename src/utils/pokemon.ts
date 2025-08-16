import { Pokemon } from '../types/pokemon';
import { POKEMON_CONSTANTS, TYPE_COLORS } from '../constants/pokemon';

export const formatPokemonNumber = (id: number): string => {
  return `#${id.toString().padStart(4, "0")}`;
};

export const getPokemonImage = (pokemon: Pokemon): string => {
  return (
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default ||
    POKEMON_CONSTANTS.DEFAULT_IMAGE
  );
};

export const getTypeColor = (typeName: string): string => {
  return TYPE_COLORS[typeName] || "#777";
};

export const formatStatName = (statName: string): string => {
  return statName.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase());
};

export const formatAbilityName = (abilityName: string): string => {
  return abilityName
    .replace("-", " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());
};

export const capitalizeFirstLetter = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const calculateStatPercentage = (baseStat: number): number => {
  return (baseStat / POKEMON_CONSTANTS.MAX_STAT_VALUE) * 100;
};
