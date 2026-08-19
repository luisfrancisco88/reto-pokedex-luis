import {
  EXCLUDED_TYPES,
  getOfficialArtworkUrl,
  getPokemonIdFromUrl,
  TYPE_COLORS,
} from "@poke/shared";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchPokemonByType, fetchTypes, takeHomePokemon } from "../api/pokeApi";
import { PokemonCard } from "../components/PokemonCard";
import { StatusFeedback } from "../components/StatusFeedback";

export function HomePage() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("fire");

  const typesQuery = useQuery({
    queryKey: ["pokemon-types"],
    queryFn: ({ signal }) => fetchTypes(signal),
  });

  const pokemonQuery = useQuery({
    queryKey: ["pokemon-by-type", selectedType],
    queryFn: ({ signal }) => fetchPokemonByType(selectedType, signal),
  });

  const types =
    typesQuery.data?.results.filter((type) => !EXCLUDED_TYPES.includes(type.name)) ?? [];
  const pokemon = pokemonQuery.data ? takeHomePokemon(pokemonQuery.data) : [];

  return (
    <section className="animate-fade-in">
      <h1 className="text-3xl font-bold">Explora por tipo</h1>
      <p className="mt-1 text-slate-500 dark:text-slate-400">
        10 Pokémon por categoría, directo desde PokeAPI.
      </p>

      {typesQuery.isLoading ? (
        <StatusFeedback status="loading" message="Cargando tipos..." />
      ) : null}
      {typesQuery.isError ? (
        <StatusFeedback
          status="error"
          message="No se pudieron cargar los tipos."
          onRetry={() => void typesQuery.refetch()}
        />
      ) : null}

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {types.map((type) => {
          const active = type.name === selectedType;
          return (
            <button
              key={type.name}
              type="button"
              onClick={() => setSelectedType(type.name)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                active ? "text-white shadow-md" : "bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              }`}
              style={active ? { background: TYPE_COLORS[type.name] ?? "#e3350d" } : undefined}
            >
              {type.name}
            </button>
          );
        })}
      </div>

      {pokemonQuery.isLoading ? (
        <StatusFeedback status="loading" message="Cargando Pokémon..." />
      ) : null}
      {pokemonQuery.isError ? (
        <StatusFeedback
          status="error"
          message="No se pudo cargar la categoría."
          onRetry={() => void pokemonQuery.refetch()}
        />
      ) : null}
      {!pokemonQuery.isLoading && pokemon.length === 0 && !pokemonQuery.isError ? (
        <StatusFeedback status="empty" message="No hay Pokémon en esta categoría." />
      ) : null}

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {pokemon.map((item) => (
          <PokemonCard
            key={item.name}
            name={item.name}
            image={getOfficialArtworkUrl(getPokemonIdFromUrl(item.url))}
            onSelect={() => navigate(`/pokemon/${item.name}`)}
          />
        ))}
      </div>
    </section>
  );
}
