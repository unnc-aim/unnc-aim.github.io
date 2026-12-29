/**
 * Scroll reveal — one-shot IntersectionObserver that adds `.is-in` to every
 * `.aim-reveal` element inside `root` when it enters the viewport.
 *
 * Progressive: the hidden state lives under `html.js` (set by the layer's
 * inline script), so without JS nothing is ever hidden. Reduced motion: the
 * composable returns before observing anything, and the CSS forces the
 * visible end state.
 */
export function initReveal(root: ParentNode): () => void {
  if (import.meta.server) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return () => {};
  const els = Array.from(root.querySelectorAll<HTMLElement>(".aim-reveal"));
  if (typeof IntersectionObserver === "undefined") {
    els.forEach((el) => el.classList.add("is-in"));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
