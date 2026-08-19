export type Theme = "light" | "dark";

export type HistoryItem = {
  name: string;
  image: string;
  visits: number;
};

export type NamedResource = {
  name: string;
  url: string;
};

export type PokemonListResponse = {
  count: number;
  next: string | null;
  results: NamedResource[];
};

export type PokemonTypeResponse = {
  pokemon: Array<{
    pokemon: NamedResource;
  }>;
};

export type PokemonSprites = {
  front_default: string | null;
  other?: {
    dream_world?: {
      front_default: string | null;
    };
    "official-artwork"?: {
      front_default: string | null;
    };
  };
};

export type PokemonDetail = {
  id: number;
  name: string;
  types: Array<{
    type: {
      name: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
  sprites: PokemonSprites;
};
