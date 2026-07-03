import type { ReactNode } from "react";

type Variant = "courses" | "learning" | "lessons" | "users" | "search";

const illustrations: Record<Variant, ReactNode> = {
  courses: (
    <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10" aria-hidden="true">
      <path d="M10 16h18v34l-18-6V16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M54 16H36v34l18-6V16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 16c6-4 12-4 18 0M36 16c6-4 12-4 18 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="9" r="3" fill="rgb(var(--c-marigold))" />
    </svg>
  ),
  learning: (
    <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10" aria-hidden="true">
      <circle cx="10" cy="46" r="3" fill="rgb(var(--c-marigold))" />
      <circle cx="24" cy="38" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="38" cy="46" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="52" cy="30" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M12 44 22 39M27 39 36 44M41 44 50 32" stroke="currentColor" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
    </svg>
  ),
  lessons: (
    <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10" aria-hidden="true">
      <rect x="14" y="8" width="36" height="48" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M22 20h20M22 30h20M22 40h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="46" cy="46" r="3" fill="rgb(var(--c-marigold))" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10" aria-hidden="true">
      <circle cx="24" cy="22" r="8" stroke="currentColor" strokeWidth="2" />
      <path d="M10 50c2-10 10-14 14-14s12 4 14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="46" cy="18" r="5" stroke="currentColor" strokeWidth="2" />
      <path d="M38 34c6 0 12 4 14 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="46" cy="42" r="2.5" fill="rgb(var(--c-marigold))" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10" aria-hidden="true">
      <circle cx="27" cy="27" r="14" stroke="currentColor" strokeWidth="2" />
      <path d="M37 37 50 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="27" cy="27" r="3" fill="rgb(var(--c-marigold))" />
    </svg>
  ),
};

export function EmptyState({
  variant = "search",
  title,
  subtitle,
  children,
}: {
  variant?: Variant;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="card flex flex-col items-center gap-4 p-10 text-center animate-fade-up">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface2 text-ink/70">
        {illustrations[variant]}
      </div>
      <p className="font-display text-lg font-semibold text-ink">{title}</p>
      {subtitle && <p className="max-w-sm text-sm text-muted">{subtitle}</p>}
      {children && <div className="mt-1">{children}</div>}
    </div>
  );
}
