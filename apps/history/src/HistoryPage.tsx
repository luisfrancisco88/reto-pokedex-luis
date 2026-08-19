import { getHistoryItems, HISTORY_EVENT, type HistoryItem } from "@poke/shared";
import { useEffect, useState } from "react";
import "./index.css";

type HistoryPageProps = {
  onSelect?: (name: string) => void;
};

export default function HistoryPage({ onSelect }: HistoryPageProps) {
  const [items, setItems] = useState<HistoryItem[]>(() => getHistoryItems());

  useEffect(() => {
    const sync = () => setItems(getHistoryItems());
    window.addEventListener("storage", sync);
    window.addEventListener(HISTORY_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(HISTORY_EVENT, sync);
    };
  }, []);

  if (items.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
        <h1 className="text-2xl font-bold">Historial</h1>
        <p className="mt-2 text-slate-500">Aún no has visitado ningún Pokémon.</p>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Historial</h1>
      <p className="mt-1 text-slate-500 dark:text-slate-400">Pokémon visitados y número de visitas.</p>
      <ul className="mt-6 grid gap-3">
        {items.map((item) => (
          <li key={item.name}>
            <button
              type="button"
              onClick={() => onSelect?.(item.name)}
              className="flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <img src={item.image} alt={item.name} className="h-16 w-16 object-contain" />
              <span className="flex-1 text-lg font-semibold capitalize">{item.name}</span>
              <span className="rounded-full bg-slate-900 px-3 py-1 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">
                {item.visits} {item.visits === 1 ? "visita" : "visitas"}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
