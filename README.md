# Pokédex — Microfrontends

Aplicación frontend con **React + Vite + Module Federation**: login, home por tipos, buscador con infinite scroll, detalle de Pokémon e historial persistente.

## Stack

| Área | Elección | Motivo |
| --- | --- | --- |
| UI | React 18 + TypeScript + Tailwind CSS | Estándar actual, UI rápida y consistente |
| Estado | Zustand | Suficiente para auth/theme/UI; Redux sería exceso |
| Data fetching | TanStack Query | Cache, loading/error y infinite query sin boilerplate |
| Microfrontends | `@originjs/vite-plugin-federation` | Module Federation sobre Vite |

## Arquitectura

```
apps/shell            → Host   http://localhost:3000
apps/pokemon-detail   → MF1    http://localhost:3001
apps/history          → MF2    http://localhost:3002
packages/shared       → tipos, storage y helpers (sin UI)
```

- **Shell**: sesión, layout, home, buscador, tema y toast.
- **MF1**: detalle autónomo (imagen SVG, tipos y stats).
- **MF2**: historial autónomo leído desde `localStorage`.
- Los remotes no conocen el router del host: reciben `pokemonId` / `onSelect`.

## Instalación

```bash
npm install
```

## Scripts

```bash
npm run dev      # remotes (preview) + shell (vite)
npm test         # tests del dominio (historial y helpers)
npm run build    # build de las 3 apps
```

Puertos fijos: **3000 / 3001 / 3002**.

El plugin de federation expone los remotes en **build + preview**. `npm run dev` construye MF1 y MF2, los sirve en preview y levanta el shell.

## Login

No hay backend. Cualquier usuario y contraseña de **mínimo 3 caracteres** inicia sesión. La sesión se guarda en `localStorage`.

## Historial y toast

Estructura persistida:

```ts
{
  items: Array<{ name: string; image: string; visits: number }>,
  lastVisited: { name: string; image: string; visits: number } | null,
  toastPending: boolean
}
```

- Al abrir un detalle se incrementa el contador. Si ya existía, no se duplica: se mueve al inicio.
- Tras recargar, si `toastPending` es `true`, el shell muestra el toast del último Pokémon.
- **Cerrar** deja `toastPending` en `false`. No vuelve a mostrarse hasta una visita nueva.

Host y MF2 se sincronizan con la misma clave `poke:history` y el evento `poke-history-updated`.

## PokeAPI

- Home: `GET /type` + `GET /type/{type}` → 10 Pokémon.
- Buscador: `GET /pokemon?limit=30&offset=0` e infinite scroll (`offset += 30`).
- Búsqueda exacta: `GET /pokemon/{name}` en lowercase, sin espacios ni acentos.
- Detalle: `GET /pokemon/{id}` con SVG de dream-world y fallback a official artwork.

## Requisitos

- Node 18+
- npm 9+
