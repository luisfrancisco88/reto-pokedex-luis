import { useAuthStore } from "../stores/authStore";
import { useSearchStore } from "../stores/searchStore";
import { useThemeStore } from "../stores/themeStore";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

export function Header() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const openSearch = useSearchStore((state) => state.open);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <NavLink to="/" className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-poke-red text-sm text-white">
            Pk
          </span>
          Pokédex
        </NavLink>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openSearch}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-poke-red hover:text-poke-red dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Buscar
          </button>
          <NavLink
            to="/history"
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`
            }
          >
            Historial
          </NavLink>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-lg dark:border-slate-700"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium capitalize dark:border-slate-700 dark:text-white"
            >
              {user}
              <span className="text-xs">▾</span>
            </button>
            {menuOpen ? (
              <div className="absolute right-0 mt-2 w-40 animate-slide-down rounded-2xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate("/login");
                  }}
                  className="w-full rounded-xl px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  Cerrar sesión
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
