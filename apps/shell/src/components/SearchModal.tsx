import { getOfficialArtworkUrl, getPokemonIdFromUrl, normalizeSearchName, SEARCH_PAGE_SIZE } from "@poke/shared";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchPokemonByName, fetchPokemonPage } from "../api/pokeApi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSearchStore } from "../stores/searchStore";
import { PokemonCard } from "./PokemonCard";
import { StatusFeedback } from "./StatusFeedback";

export function SearchModal() {
  const isOpen = useSearchStore((state) => state.isOpen);
  const close = useSearchStore((state) => state.close);
  const navigate = useNavigate();
  const [term, setTerm] = useState("");
  const [query, setQuery] = useState("");

  const listQuery = useInfiniteQuery({
    queryKey: ["pokemon-search-list"],
    queryFn: ({ pageParam, signal }) => fetchPokemonPage(pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages) => (lastPage.next ? pages.length * SEARCH_PAGE_SIZE : undefined),
    enabled: isOpen && query.length === 0,
  });

  const exactQuery = useQuery({
    queryKey: ["pokemon-exact", query],
    queryFn: ({ signal }) => fetchPokemonByName(query, signal),
    enabled: isOpen && query.length > 0,
  });

  const loadMore = useCallback(() => {
    void listQuery.fetchNextPage();
  }, [listQuery.fetchNextPage]);

  const sentinelRef = useInfiniteScroll(
    Boolean(isOpen && query.length === 0 && listQuery.hasNextPage && !listQuery.isFetchingNextPage),
    loadMore,
  );

  useEffect(() => {
    const handle = window.setTimeout(() => {
      setQuery(normalizeSearchName(term));
    }, 400);
    return () => window.clearTimeout(handle);
  }, [term]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  if (!isOpen) {
    return null;
  }

  const listItems =
    listQuery.data?.pages.flatMap((page) =>
      page.results.map((pokemon) => ({
        name: pokemon.name,
        image: getOfficialArtworkUrl(getPokemonIdFromUrl(pokemon.url)),
      })),
    ) ?? [];

  const exactItem = exactQuery.data
    ? {
        name: exactQuery.data.name,
        image: getOfficialArtworkUrl(exactQuery.data.id),
      }
    : null;

  const showExact = query.length > 0;

  return (
    <div className="fixed inset-0 z-40 animate-fade-in bg-slate-950/95 text-white">
      <div className="mx-auto flex h-full max-w-6xl flex-col px-4 py-6">
        <div className="flex items-center gap-3">
          <input
            autoFocus
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                setQuery(normalizeSearchName(term));
              }
            }}
            placeholder="Buscar por nombre exacto"
            className="h-12 flex-1 rounded-2xl border border-slate-700 bg-slate-900 px-4 text-white outline-none placeholder:text-slate-500 focus:border-poke-yellow"
          />
          <button
            type="button"
            onClick={close}
            className="h-12 rounded-2xl bg-white px-4 font-semibold text-slate-900"
          >
            Cerrar
          </button>
        </div>

        <div className="mt-6 min-h-0 flex-1 overflow-y-auto pr-1">
          {showExact && exactQuery.isLoading ? (
            <StatusFeedback status="loading" message="Buscando Pokémon..." />
          ) : null}
          {showExact && exactQuery.isError ? (
            <StatusFeedback
              status="error"
              message="No se pudo completar la búsqueda."
              onRetry={() => void exactQuery.refetch()}
            />
          ) : null}
          {showExact && !exactQuery.isLoading && !exactItem ? (
            <StatusFeedback status="empty" message="No encontrado" />
          ) : null}
          {showExact && exactItem ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              <PokemonCard
                name={exactItem.name}
                image={exactItem.image}
                onSelect={() => {
                  close();
                  navigate(`/pokemon/${exactItem.name}`);
                }}
              />
            </div>
          ) : null}

          {!showExact && listQuery.isLoading ? (
            <StatusFeedback status="loading" message="Cargando Pokémon..." />
          ) : null}
          {!showExact && listQuery.isError ? (
            <StatusFeedback
              status="error"
              message="No se pudo cargar el listado."
              onRetry={() => void listQuery.refetch()}
            />
          ) : null}
          {!showExact && listItems.length > 0 ? (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {listItems.map((pokemon) => (
                  <PokemonCard
                    key={pokemon.name}
                    name={pokemon.name}
                    image={pokemon.image}
                    onSelect={() => {
                      close();
                      navigate(`/pokemon/${pokemon.name}`);
                    }}
                  />
                ))}
              </div>
              <div ref={sentinelRef} className="h-12" />
              {listQuery.isFetchingNextPage ? (
                <p className="py-4 text-center text-sm text-slate-400">Cargando más...</p>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
