export const POKE_API_BASE = "https://pokeapi.co/api/v2";
export const SEARCH_PAGE_SIZE = 30;
export const HOME_PAGE_SIZE = 10;
export const HISTORY_KEY = "poke:history";
export const SESSION_KEY = "poke:session";
export const THEME_KEY = "poke:theme";
export const HISTORY_EVENT = "poke-history-updated";
export const EXCLUDED_TYPES = ["unknown", "shadow", "stellar"];

export const TYPE_COLORS: Record<string, string> = {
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
};
