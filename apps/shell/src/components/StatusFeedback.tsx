type StatusFeedbackProps = {
  status: "loading" | "error" | "empty";
  message: string;
  onRetry?: () => void;
};

export function StatusFeedback({ status, message, onRetry }: StatusFeedbackProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      {status === "loading" ? (
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-poke-red dark:border-slate-600" />
      ) : null}
      <p className="text-sm text-slate-500 dark:text-slate-400">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-full bg-poke-red px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
        >
          Reintentar
        </button>
      ) : null}
    </div>
  );
}
