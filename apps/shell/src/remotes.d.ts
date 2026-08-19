declare module "pokemonDetail/PokemonDetail" {
  import type { ComponentType } from "react";

  const PokemonDetail: ComponentType<{
    pokemonId: string;
    onPokemonLoaded?: (pokemon: { name: string; image: string }) => void;
  }>;

  export default PokemonDetail;
}

declare module "pokemonHistory/HistoryPage" {
  import type { ComponentType } from "react";

  const HistoryPage: ComponentType<{
    onSelect?: (name: string) => void;
  }>;

  export default HistoryPage;
}
