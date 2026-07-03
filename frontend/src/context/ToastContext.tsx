import { createContext, useCallback, useMemo, useRef, useState, type ReactNode } from "react";

export type ToastVariant = "success" | "error";
interface ToastItem { id: number; message: string; variant: ToastVariant; }
interface ToastContextValue { showToast: (message: string, variant?: ToastVariant) => void; }

export const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

const DURATION = 4000;

function ToastIcon({ variant }: { variant: ToastVariant }) {
  if (variant === "success") {
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-marigold/15 text-marigold">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-vermilion/15 text-vermilion">
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <path d="M12 9v4M12 17h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      </svg>
    </span>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts(current => current.filter(t => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, variant: ToastVariant = "success") => {
    const id = ++idRef.current;
    setToasts(current => [...current, { id, message, variant }]);
    setTimeout(() => dismiss(id), DURATION);
  }, [dismiss]);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-center gap-2.5 px-4 py-4 sm:items-end sm:px-6"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map(t => (
          <div
            key={t.id}
            role="status"
            className={
              "pointer-events-auto flex w-full max-w-sm animate-toast-in items-start gap-3 rounded-xl border border-border border-l-4 bg-surface py-3 pl-3 pr-3 shadow-lift " +
              (t.variant === "success" ? "border-l-marigold" : "border-l-vermilion")
            }
          >
            <ToastIcon variant={t.variant} />
            <p className="flex-1 pt-1 text-sm font-medium text-ink">{t.message}</p>
            <button
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface2 hover:text-ink"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
