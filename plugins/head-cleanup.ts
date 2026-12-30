/**
 * Head-tag fixes for the markuxt layer (plugins/ is auto-registered).
 *
 * 1. Strip the layer's render-blocking Google Fonts <link> (DM Sans + Fraunces)
 *    and its two preconnect hints. The layer's `app.head.link` array is
 *    concatenated with ours, so the link cannot be removed from
 *    nuxt.config.ts. Nothing on this site uses those families (the display face
 *    is the self-hosted Archivo Black, body and mono are system stacks), while a
 *    blocking stylesheet on fonts.googleapis.com stalls first paint for visitors
 *    on networks where Google is unreachable.
 * 2. Re-prefix the site's root-absolute icon links (favicon, apple-touch-icon;
 *    declared in nuxt.config.ts app.head) with `app.baseURL` when the site is
 *    built for a sub-path. Under the production base `/` this is a no-op.
 *
 * The font-link strip runs on the server (so the static HTML is right) and on
 * the client (so hydration does not add the link back). unhead renders
 * `ctx.tags` after this hook, so editing the array in place is enough. If this
 * plugin ever misbehaves, delete it — the Google Fonts link simply returns.
 */
interface ResolvedHeadTag {
  tag: string;
  props: Record<string, unknown>;
}

const GOOGLE_FONT_HOSTS = [
  "https://fonts.googleapis.com",
  "https://fonts.gstatic.com",
];

export default defineNuxtPlugin(() => {
  const hooks = injectHead().hooks;
  if (!hooks) return;

  const base = (useRuntimeConfig().app as { baseURL?: string }).baseURL || "/";

  hooks.hook("tags:resolve", (ctx: { tags: ResolvedHeadTag[] }) => {
    const { tags } = ctx;
    for (let i = tags.length - 1; i >= 0; i--) {
      const tag = tags[i];
      if (!tag || tag.tag !== "link") continue;
      const href = String(tag.props.href ?? "");

      if (GOOGLE_FONT_HOSTS.some((host) => href.startsWith(host))) {
        tags.splice(i, 1);
        continue;
      }

      // `rel` is a token list ("icon", "shortcut icon", "apple-touch-icon").
      const rel = String(tag.props.rel ?? "").split(/\s+/);
      const isIcon = rel.some(
        (token) => token === "icon" || token === "apple-touch-icon",
      );
      if (isIcon && base !== "/" && href.startsWith("/")) {
        tag.props.href = `${base.replace(/\/?$/, "/")}${href.slice(1)}`;
      }
    }
  });
});
