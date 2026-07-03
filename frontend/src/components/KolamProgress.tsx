/**
 * Kalvi's signature progress element: a row of kolam-style dots.
 * Each dot is one lesson; completed dots glow and fill with a soft
 * marigold gradient as they pop in.
 */
export function KolamProgress({
  total,
  completed,
  onDark = false,
  size = "md",
}: {
  total: number;
  completed: number;
  onDark?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  if (total === 0) return <span className="eyebrow">No lessons yet</span>;
  const dots = Array.from({ length: total }, (_, i) => i < completed);
  const dotSize = size === "lg" ? "h-3.5 w-3.5" : size === "sm" ? "h-2 w-2" : "h-2.5 w-2.5";

  return (
    <div className="flex items-center gap-3" role="img" aria-label={`${completed} of ${total} lessons complete`}>
      <div className="flex flex-wrap items-center gap-1.5">
        {dots.map((done, i) => (
          <span
            key={i}
            className={
              dotSize +
              " inline-block shrink-0 rounded-full transition-all duration-300 " +
              (done
                ? "animate-dot-fill shadow-glow-sm"
                : onDark
                  ? "ring-1 ring-inset ring-chalk/25"
                  : "ring-1 ring-inset ring-ink/15")
            }
            style={
              done
                ? {
                    animationDelay: `${i * 50}ms`,
                    backgroundImage:
                      "radial-gradient(circle at 32% 28%, rgb(var(--c-marigold)) 0%, rgb(var(--c-marigold) / 0.78) 100%)",
                  }
                : undefined
            }
          />
        ))}
      </div>
      <span className={"font-mono text-xs " + (onDark ? "text-chalk/70" : "text-muted")}>
        {completed}/{total}
      </span>
    </div>
  );
}
