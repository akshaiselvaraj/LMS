/**
 * Kalvi's signature progress element: a row of kolam-style dots.
 * Each dot is one lesson; completed dots fill marigold with an ink ring.
 */
export function KolamProgress({ total, completed, onDark = false }: { total: number; completed: number; onDark?: boolean }) {
  if (total === 0) return <span className="eyebrow text-khaki">No lessons yet</span>;
  const dots = Array.from({ length: total }, (_, i) => i < completed);
  return (
    <div className="flex items-center gap-3" role="img" aria-label={`${completed} of ${total} lessons complete`}>
      <div className="flex flex-wrap items-center gap-1.5">
        {dots.map((done, i) => (
          <span
            key={i}
            className={
              "inline-block h-3 w-3 rounded-full border-2 transition-colors duration-300 " +
              (done
                ? "bg-marigold border-ink"
                : onDark
                  ? "border-chalkdim/60 bg-transparent"
                  : "border-ink/30 bg-transparent")
            }
          />
        ))}
      </div>
      <span className={"font-mono text-xs " + (onDark ? "text-chalkdim" : "text-khaki")}>
        {completed}/{total}
      </span>
    </div>
  );
}
