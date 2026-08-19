import { lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { RemoteBoundary } from "../components/RemoteBoundary";
import { StatusFeedback } from "../components/StatusFeedback";

const HistoryRemote = lazy(() => import("pokemonHistory/HistoryPage"));

export function HistoryPage() {
  const navigate = useNavigate();

  return (
    <RemoteBoundary>
      <Suspense fallback={<StatusFeedback status="loading" message="Cargando historial..." />}>
        <HistoryRemote onSelect={(name) => navigate(`/pokemon/${name}`)} />
      </Suspense>
    </RemoteBoundary>
  );
}
