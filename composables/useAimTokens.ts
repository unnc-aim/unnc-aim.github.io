/**
 * CSS-token access for client-side drawing (the hero canvas).
 * Colours live in styles/_theme.css; the canvas reads them at runtime and
 * re-reads them whenever the layer flips `data-color-mode` on <html>.
 */
export function readToken(name: string, fallback = ""): string {
  if (import.meta.server) return fallback;
  return (
    getComputedStyle(document.documentElement).getPropertyValue(name).trim() ||
    fallback
  );
}

/** Calls `cb` whenever the colour mode attribute changes; returns an unwatch fn. */
export function onColorModeChange(cb: () => void): () => void {
  if (import.meta.server) return () => {};
  const el = document.documentElement;
  const observer = new MutationObserver(cb);
  observer.observe(el, {
    attributes: true,
    attributeFilter: ["data-color-mode"],
  });
  return () => observer.disconnect();
}

export function prefersReducedMotion(): boolean {
  return (
    !import.meta.server &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
