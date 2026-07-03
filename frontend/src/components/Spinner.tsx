export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-12 justify-center" role="status">
      <span className="inline-block h-3 w-3 animate-ping rounded-full bg-marigold" />
      <span className="eyebrow text-khaki">{label}…</span>
    </div>
  );
}
