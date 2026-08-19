import { dismissToast, getLastVisited, isToastPending } from "@poke/shared";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function LastVisitToast() {
  const [visible, setVisible] = useState(() => isToastPending());
  const lastVisited = getLastVisited();
  const navigate = useNavigate();

  if (!visible || !lastVisited) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-slide-up">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-slate-700 dark:bg-slate-800">
        <button
          type="button"
          onClick={() => navigate(`/pokemon/${lastVisited.name}`)}
          className="flex items-center gap-3 text-left"
        >
          <img src={lastVisited.image} alt={lastVisited.name} className="h-12 w-12 object-contain" />
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Último Pokémon visitado</p>
            <p className="font-semibold capitalize">{lastVisited.name}</p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => {
            dismissToast();
            setVisible(false);
          }}
          className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-white dark:text-slate-900"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
