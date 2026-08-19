import { describe, expect, it } from "vitest";
import {
  getDreamWorldUrl,
  getOfficialArtworkUrl,
  getPokemonIdFromUrl,
  getPokemonImageFromSprites,
  normalizeSearchName,
} from "./pokemon";

describe("pokemon helpers", () => {
  it("should return the pokemon id when the url ends with a numeric id", () => {
    const url = "https://pokeapi.co/api/v2/pokemon/4/";

    const id = getPokemonIdFromUrl(url);

    expect(id).toBe("4");
  });

  it("should return official artwork url when building image from id", () => {
    const id = 25;

    const url = getOfficialArtworkUrl(id);

    expect(url).toBe(
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    );
  });

  it("should prefer dream world svg when it is available", () => {
    const svg = "https://example.com/pikachu.svg";

    const image = getPokemonImageFromSprites(
      {
        front_default: "https://example.com/fallback.png",
        other: {
          dream_world: { front_default: svg },
          "official-artwork": { front_default: "https://example.com/art.png" },
        },
      },
      25,
    );

    expect(image).toBe(svg);
  });

  it("should use official artwork when dream world svg is missing", () => {
    const artwork = "https://example.com/art.png";

    const image = getPokemonImageFromSprites(
      {
        front_default: "https://example.com/fallback.png",
        other: {
          dream_world: { front_default: null },
          "official-artwork": { front_default: artwork },
        },
      },
      25,
    );

    expect(image).toBe(artwork);
  });

  it("should normalize search name when it has spaces and accents", () => {
    const value = " Pikachú ";

    const name = normalizeSearchName(value);

    expect(name).toBe("pikachu");
  });

  it("should return dream world url when building svg from id", () => {
    const id = 4;

    const url = getDreamWorldUrl(id);

    expect(url).toBe(
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/4.svg",
    );
  });
});
