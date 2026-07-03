import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export function AuthShell({
  eyebrow,
  title,
  footer,
  children,
}: {
  eyebrow: string;
  title: string;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid md:min-h-[640px] md:grid-cols-2">
      <div
        className="relative hidden overflow-hidden md:flex md:flex-col md:justify-between md:p-10"
        style={{ backgroundImage: "linear-gradient(160deg, rgb(var(--hero-from)) 0%, rgb(var(--hero-to)) 100%)" }}
      >
        <div className="absolute inset-0 bg-mesh" aria-hidden="true" />
        <Link to="/" className="relative font-display text-xl font-extrabold text-chalk">Kalvi</Link>
        <div className="relative">
          <div className="grid grid-cols-6 gap-2" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className={"h-2.5 w-2.5 rounded-full " + (i % 3 === 0 ? "shadow-glow-sm" : "ring-1 ring-inset ring-chalk/20")}
                style={
                  i % 3 === 0
                    ? { backgroundImage: "radial-gradient(circle at 32% 28%, rgb(var(--c-marigold)) 0%, rgb(var(--c-marigold) / 0.78) 100%)" }
                    : undefined
                }
              />
            ))}
          </div>
          <p className="mt-8 max-w-sm font-display text-2xl font-semibold leading-snug text-chalk">
            &ldquo;Every lesson leaves a dot on the board.&rdquo;
          </p>
          <p className="mt-2 text-sm text-chalk/60">A small, honest way to learn and to teach.</p>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-14 sm:px-6 sm:py-20">
        <div className="w-full max-w-sm animate-fade-up">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-1 font-display text-fluid-3xl font-extrabold tracking-tight text-ink">{title}</h1>
          <div className="card mt-7 p-6 sm:p-7">{children}</div>
          {footer}
        </div>
      </div>
    </div>
  );
}
