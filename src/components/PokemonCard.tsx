import React from "react";
import { useNavigate } from "react-router-dom";
import { capitalizeFirstLetter } from "../utils/pokemon";

interface BasicPokemon {
  name: string;
  url: string;
}

interface PokemonCardProps {
  pokemon: BasicPokemon;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon }) => {
  const navigate = useNavigate();

  const extractIdFromUrl = (url: string): number => {
    const parts = url.split('/');
    return parseInt(parts[parts.length - 2]);
  };

  const handleClick = () => {
    const id = extractIdFromUrl(pokemon.url);
    navigate(`/pokemon/${id}`);
  };

  const pokemonId = extractIdFromUrl(pokemon.url);
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;

  return (
    <div 
      className="bg-white rounded-xl border border-gray-200 p-4 text-center cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 md:p-3" 
      onClick={handleClick}
    >
      <div className="w-full h-32 flex items-center justify-center mb-3 md:h-28 sm:h-24">
        <img
          src={imageUrl}
          alt={pokemon.name}
          className="max-w-full max-h-full object-contain"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder-pokemon.png";
          }}
        />
      </div>
      <div className="text-center">
        <h3 className="m-0 mb-1 text-base font-semibold text-gray-800 capitalize md:text-sm">
          {capitalizeFirstLetter(pokemon.name)}
        </h3>
        <p className="m-0 text-sm text-gray-600 font-medium md:text-xs">
          #{pokemonId.toString().padStart(3, '0')}
        </p>
      </div>
    </div>
  );
};

export default PokemonCard;
