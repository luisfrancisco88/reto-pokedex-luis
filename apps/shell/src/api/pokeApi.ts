import {
  HOME_PAGE_SIZE,
  POKE_API_BASE,
  SEARCH_PAGE_SIZE,
  type NamedResource,
  type PokemonDetail,
  type PokemonListResponse,
  type PokemonTypeResponse,
} from "@poke/shared";

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error("No se pudo consultar PokeAPI");
  }
  return response.json() as Promise<T>;
}

export function fetchTypes(signal?: AbortSignal): Promise<{ results: NamedResource[] }> {
  return getJson(`${POKE_API_BASE}/type`, signal);
}

export function fetchPokemonByType(
  type: string,
  signal?: AbortSignal,
): Promise<PokemonTypeResponse> {
  return getJson(`${POKE_API_BASE}/type/${type}`, signal);
}

export function fetchPokemonPage(
  offset: number,
  signal?: AbortSignal,
): Promise<PokemonListResponse> {
  return getJson(
    `${POKE_API_BASE}/pokemon?limit=${SEARCH_PAGE_SIZE}&offset=${offset}`,
    signal,
  );
}

export async function fetchPokemonByName(
  name: string,
  signal?: AbortSignal,
): Promise<PokemonDetail | null> {
  const response = await fetch(`${POKE_API_BASE}/pokemon/${name}`, { signal });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error("No se pudo buscar el Pokémon");
  }
  return response.json() as Promise<PokemonDetail>;
}

export function takeHomePokemon(response: PokemonTypeResponse): NamedResource[] {
  return response.pokemon.slice(0, HOME_PAGE_SIZE).map((entry) => entry.pokemon);
}
