import { useEffect } from "react";

export function usePageTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} · Kalvi` : "Kalvi — Learn by doing";
    return () => { document.title = previous; };
  }, [title]);
}
