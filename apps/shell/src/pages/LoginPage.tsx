import { useAuthStore } from "../stores/authStore";
import { useThemeStore } from "../stores/themeStore";
import { useState, type FormEvent } from "react";
import { Navigate } from "react-router-dom";

export function LoginPage() {
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const name = username.trim();
    if (name.length < 3 || password.trim().length < 3) {
      setError("Usuario y contraseña deben tener al menos 3 caracteres.");
      return;
    }
    login(name);
  };

  return (
    <div className="relative grid min-h-screen place-items-center bg-slate-100 px-4 dark:bg-slate-950">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Cambiar tema"
        className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-lg dark:border-slate-700 dark:bg-slate-800"
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md animate-slide-up rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-poke-red text-lg font-bold text-white">
            Pk
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Pokédex</h1>
          <p className="mt-1 text-sm text-slate-500">Inicia sesión para explorar Pokémon</p>
        </div>
        <label className="mb-4 block">
          <span className="mb-1 block text-sm font-medium">Usuario</span>
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-poke-red dark:border-slate-700 dark:bg-slate-800"
          />
        </label>
        <label className="mb-4 block">
          <span className="mb-1 block text-sm font-medium">Contraseña</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-poke-red dark:border-slate-700 dark:bg-slate-800"
          />
        </label>
        {error ? <p className="mb-4 text-sm text-red-500">{error}</p> : null}
        <button
          type="submit"
          className="h-11 w-full rounded-2xl bg-poke-red font-semibold text-white transition hover:brightness-110"
        >
          Iniciar sesión
        </button>
      </form>
    </div>
  );
}
