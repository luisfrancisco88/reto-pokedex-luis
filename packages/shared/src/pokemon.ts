import type { PokemonSprites } from "./types";

export function getPokemonIdFromUrl(url: string): string {
  const segments = url.split("/").filter(Boolean);
  const id = segments[segments.length - 1];
  if (!id) {
    throw new Error("URL de Pokémon inválida");
  }
  return id;
}

export function getOfficialArtworkUrl(id: string | number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function getDreamWorldUrl(id: string | number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`;
}

export function getPokemonImageFromSprites(sprites: PokemonSprites, id: number): string {
  return (
    sprites.other?.dream_world?.front_default ??
    sprites.other?.["official-artwork"]?.front_default ??
    sprites.front_default ??
    getOfficialArtworkUrl(id)
  );
}

export function normalizeSearchName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // diacríticos / acentos
    .toLowerCase()
    .replace(/\s+/g, ""); // espacios
}
