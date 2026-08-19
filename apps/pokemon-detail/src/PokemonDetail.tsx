import {
  getDreamWorldUrl,
  getOfficialArtworkUrl,
  getPokemonImageFromSprites,
  POKE_API_BASE,
  TYPE_COLORS,
  type PokemonDetail as PokemonDetailData,
} from "@poke/shared";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import "./index.css";

type PokemonDetailProps = {
  pokemonId: string;
  onPokemonLoaded?: (pokemon: { name: string; image: string }) => void;
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

async function fetchPokemonDetail(id: string, signal?: AbortSignal): Promise<PokemonDetailData> {
  const response = await fetch(`${POKE_API_BASE}/pokemon/${id}`, { signal });
  if (!response.ok) {
    throw new Error("No se pudo cargar el detalle");
  }
  return response.json() as Promise<PokemonDetailData>;
}

function StatBar({ label, value }: { label: string; value: number }) {
  const width = Math.min(100, Math.round((value / 255) * 100));

  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span className="capitalize text-slate-500 dark:text-slate-400">{label.replaceAll("-", " ")}</span>
        <span className="font-semibold">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className="h-full rounded-full bg-poke-red transition-all duration-500"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function PokemonDetailView({ pokemonId, onPokemonLoaded }: PokemonDetailProps) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["pokemon-detail", pokemonId],
    queryFn: ({ signal }) => fetchPokemonDetail(pokemonId, signal),
  });
  const [image, setImage] = useState("");

  useEffect(() => {
    if (!data) {
      return;
    }
    setImage(getDreamWorldUrl(data.id));
    onPokemonLoaded?.({
      name: data.name,
      image: getPokemonImageFromSprites(data.sprites, data.id),
    });
  }, [data, onPokemonLoaded]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-poke-red" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="py-16 text-center">
        <p className="text-slate-500">No se pudo cargar el detalle.</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-3 cursor-pointer rounded-full bg-poke-red px-4 py-2 text-sm font-semibold text-white"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-10">
      <div className="grid gap-8 md:grid-cols-[220px_1fr] md:items-center">
        <img
          src={image || getOfficialArtworkUrl(data.id)}
          alt={data.name}
          onError={() => {
            const fallback = getOfficialArtworkUrl(data.id);
            if (image !== fallback) {
              setImage(fallback);
            }
          }}
          className="mx-auto h-52 w-52 object-contain md:h-60 md:w-60"
        />
        <div>
          <p className="text-sm font-semibold text-slate-400">#{String(data.id).padStart(3, "0")}</p>
          <h1 className="text-4xl font-bold capitalize">{data.name}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            {data.types.map((entry) => (
              <span
                key={entry.type.name}
                className="rounded-full px-3 py-1 text-xs font-semibold uppercase text-white"
                style={{ background: TYPE_COLORS[entry.type.name] ?? "#888888" }}
              >
                {entry.type.name}
              </span>
            ))}
          </div>
        </div>
      </div>
      <section className="mt-10 space-y-4">
        <h2 className="text-lg font-semibold">Estadísticas</h2>
        {data.stats.map((entry) => (
          <StatBar key={entry.stat.name} label={entry.stat.name} value={entry.base_stat} />
        ))}
      </section>
    </article>
  );
}

export default function PokemonDetail(props: PokemonDetailProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <PokemonDetailView {...props} />
    </QueryClientProvider>
  );
}
