import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PokemonDetail from "./PokemonDetail";

const root = document.getElementById("root");

if (!root) {
  throw new Error("No se encontró el elemento root");
}

createRoot(root).render(
  <StrictMode>
    <div className="min-h-screen bg-slate-100 p-6 dark:bg-slate-950">
      <PokemonDetail pokemonId="25" />
    </div>
  </StrictMode>,
);
