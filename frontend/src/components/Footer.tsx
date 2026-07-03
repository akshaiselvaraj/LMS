export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-base font-extrabold text-ink">Kalvi</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">கல்வி · learn</span>
        </div>
        <p className="font-mono text-xs text-muted">Every lesson leaves a dot on the board.</p>
      </div>
    </footer>
  );
}
