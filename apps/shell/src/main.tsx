import { applyTheme, readTheme } from "@poke/shared";
import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { queryClient } from "./api/queryClient";
import { App } from "./App";
import "./index.css";

applyTheme(readTheme());

const root = document.getElementById("root");

if (!root) {
  throw new Error("No se encontró el elemento root");
}

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
