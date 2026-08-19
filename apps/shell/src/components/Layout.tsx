import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { SearchModal } from "./SearchModal";
import { LastVisitToast } from "./LastVisitToast";

export function Layout() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
      <SearchModal />
      <LastVisitToast />
    </div>
  );
}
