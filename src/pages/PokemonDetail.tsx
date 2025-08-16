import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { usePokemonDetail } from "../hooks/usePokemonQueries";
import {
  formatPokemonNumber,
  getPokemonImage,
  getTypeColor,
  formatStatName,
  formatAbilityName,
  capitalizeFirstLetter,
  calculateStatPercentage,
} from "../utils/pokemon";

const PokemonDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: pokemon, isLoading: loading, error, refetch } = usePokemonDetail(id);

  const handleBackToList = () => {
    navigate("/");
  };

  const handleRetry = () => {
    refetch();
  };

  if (loading) {
    return <LoadingSpinner message="Loading Pokémon details..." />;
  }

  if (error) {
    return <ErrorMessage message="Failed to load Pokémon details. Please try again." onRetry={handleRetry} />;
  }

  if (!pokemon) {
    return <ErrorMessage message="Pokemon not found" onRetry={handleRetry} />;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 md:p-4">
      <button 
        className="bg-white text-gray-800 border-none py-3 px-5 rounded-lg cursor-pointer text-base font-semibold mb-6 transition-colors duration-200 flex items-center gap-2 hover:bg-gray-50" 
        onClick={handleBackToList}
      >
        ← Back to List
      </button>

      <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-8 text-center md:p-6">
          <h1 className="text-4xl font-bold m-0 mb-2 flex items-center justify-center gap-3 md:text-3xl sm:text-2xl">
            <span className="text-3xl md:text-2xl sm:text-xl">⚡</span>
            {capitalizeFirstLetter(pokemon.name)}
          </h1>
          <p className="text-lg font-medium m-0 opacity-90 md:text-base">
            {formatPokemonNumber(pokemon.id)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 md:gap-6 md:p-6 sm:p-5">
          <div className="flex flex-col items-center gap-6">
            <div className="w-48 h-48 bg-gray-50 rounded-full flex items-center justify-center p-5 md:w-40 md:h-40 sm:w-32 sm:h-32">
              <img
                src={getPokemonImage(pokemon)}
                alt={pokemon.name}
                className="max-w-full max-h-full object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/placeholder-pokemon.png";
                }}
              />
            </div>

            <div className="flex gap-3 flex-wrap justify-center">
              {pokemon.types.map((type: any, index: number) => (
                <span
                  key={index}
                  className="text-white py-2 px-4 rounded-full text-sm font-semibold capitalize"
                  style={{ backgroundColor: getTypeColor(type.type.name) }}
                >
                  {capitalizeFirstLetter(type.type.name)}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-4 w-full">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-xl">📏</span>
                <span className="font-semibold text-gray-800 flex-1">Height</span>
                <span className="font-medium text-gray-600">{pokemon.height / 10} m</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-xl">⚖️</span>
                <span className="font-semibold text-gray-800 flex-1">Weight</span>
                <span className="font-medium text-gray-600">{pokemon.weight / 10} kg</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-gray-50 p-6 rounded-xl md:p-4">
              <h3 className="text-xl font-bold text-gray-800 m-0 mb-4 md:text-lg">Base Stats</h3>
              <div className="flex flex-col gap-3">
                {pokemon.stats.map((stat: any, index: number) => (
                  <div key={index} className="grid grid-cols-3 items-center gap-3 md:grid-cols-1 md:gap-1">
                    <span className="text-sm font-medium text-gray-800 md:order-1">
                      {formatStatName(stat.stat.name)}
                    </span>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden md:order-2">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-300"
                        style={{ width: `${calculateStatPercentage(stat.base_stat)}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-600 md:order-3">{stat.base_stat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl md:p-4">
              <h3 className="text-xl font-bold text-gray-800 m-0 mb-4 md:text-lg">Abilities</h3>
              <div className="flex flex-col gap-2">
                {pokemon.abilities.map((ability: any, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-base font-medium text-gray-800 capitalize">
                      {formatAbilityName(ability.ability.name)}
                    </span>
                    {ability.is_hidden && (
                      <span className="bg-red-500 text-white py-1 px-2 rounded-full text-xs font-semibold">Hidden</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl md:p-4">
              <h3 className="text-xl font-bold text-gray-800 m-0 mb-4 md:text-lg">Base Experience</h3>
              <p className="text-lg font-semibold text-gray-800 m-0">{pokemon.base_experience} XP</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetail;
