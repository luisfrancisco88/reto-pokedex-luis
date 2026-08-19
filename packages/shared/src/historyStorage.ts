import { HISTORY_EVENT, HISTORY_KEY } from "./constants";
import type { HistoryItem } from "./types";

type HistoryState = {
  items: HistoryItem[];
  lastVisited: HistoryItem | null;
  toastPending: boolean;
};

function emptyState(): HistoryState {
  return {
    items: [],
    lastVisited: null,
    toastPending: false,
  };
}

function isHistoryItem(value: HistoryItem): boolean {
  return (
    typeof value.name === "string" &&
    typeof value.image === "string" &&
    typeof value.visits === "number"
  );
}

function readState(): HistoryState {
  const raw = localStorage.getItem(HISTORY_KEY);
  if (!raw) {
    return emptyState();
  }

  try {
    const parsed = JSON.parse(raw) as HistoryState;
    if (!Array.isArray(parsed.items) || !parsed.items.every(isHistoryItem)) {
      return emptyState();
    }

    return {
      items: parsed.items,
      lastVisited: parsed.lastVisited,
      toastPending: parsed.toastPending === true,
    };
  } catch {
    return emptyState();
  }
}

function writeState(state: HistoryState): void {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(state));
  window.dispatchEvent(new Event(HISTORY_EVENT));
}

export function getHistoryItems(): HistoryItem[] {
  return readState().items;
}

export function getLastVisited(): HistoryItem | null {
  return readState().lastVisited;
}

export function isToastPending(): boolean {
  return readState().toastPending;
}

export function registerVisit(pokemon: { name: string; image: string }): void {
  const state = readState();
  const current = state.items.find((item) => item.name === pokemon.name);
  const updated: HistoryItem = current
    ? { ...current, image: pokemon.image, visits: current.visits + 1 }
    : { name: pokemon.name, image: pokemon.image, visits: 1 };

  writeState({
    items: [updated, ...state.items.filter((item) => item.name !== pokemon.name)],
    lastVisited: updated,
    toastPending: true,
  });
}

export function dismissToast(): void {
  writeState({
    ...readState(),
    toastPending: false,
  });
}
