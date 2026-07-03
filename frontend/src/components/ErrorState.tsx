import type { ReactNode } from "react";

export function ErrorState({ title = "Something went wrong", message, children }: { title?: string; message: string; children?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-4 border-vermilion/30 p-10 text-center animate-fade-up" role="alert">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-vermilion/10 text-vermilion">
        <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10" aria-hidden="true">
          <path d="M32 10 58 52H6L32 10Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 26v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="44" r="1.5" fill="currentColor" />
        </svg>
      </div>
      <p className="font-display text-lg font-semibold text-ink">{title}</p>
      <p className="max-w-sm text-sm text-muted">{message}</p>
      {children && <div className="mt-1">{children}</div>}
    </div>
  );
}
