const PALETTE = [
  ["--c-marigold", "--c-emerald"],
  ["--c-emerald", "--c-board-soft"],
  ["--c-vermilion", "--c-marigold"],
  ["--c-board-soft", "--c-marigold"],
  ["--c-marigold", "--c-board-soft"],
] as const;

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

/** Deterministic on-brand gradient derived from a course title, used as an image-free card identity. */
export function courseGradient(title: string): string {
  const hash = hashString(title);
  const [from, to] = PALETTE[hash % PALETTE.length];
  const angle = 110 + (hash % 60);
  return `linear-gradient(${angle}deg, rgb(var(${from})) 0%, rgb(var(${to})) 100%)`;
}
