import { registerVisit } from "@poke/shared";
import { lazy, Suspense, useCallback } from "react";
import { useParams } from "react-router-dom";
import { RemoteBoundary } from "../components/RemoteBoundary";
import { StatusFeedback } from "../components/StatusFeedback";

const PokemonDetailRemote = lazy(() => import("pokemonDetail/PokemonDetail"));

export function PokemonDetailPage() {
  const { id } = useParams();

  const onPokemonLoaded = useCallback((pokemon: { name: string; image: string }) => {
    registerVisit(pokemon);
  }, []);

  if (!id) {
    return <StatusFeedback status="empty" message="Pokémon no especificado." />;
  }

  return (
    <RemoteBoundary>
      <Suspense fallback={<StatusFeedback status="loading" message="Cargando detalle..." />}>
        <PokemonDetailRemote pokemonId={id} onPokemonLoaded={onPokemonLoaded} />
      </Suspense>
    </RemoteBoundary>
  );
}
