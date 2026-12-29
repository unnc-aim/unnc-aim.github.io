/**
 * Base-path helpers for custom assets (images, fonts) referenced from
 * templates. `<NuxtLink>` prefixes routes itself; every raw `<img src>` must
 * go through `withBase()` so the site works under `/` and under a subpath.
 */
export function useAimBase() {
  const base = (useRuntimeConfig().app as { baseURL?: string }).baseURL || "/";
  const root = base.endsWith("/") ? base.slice(0, -1) : base; // '' for '/', '/repo' for project sites
  const withBase = (path: string) => `${root}/${path.replace(/^\//, "")}`;
  return { base, root, withBase };
}
