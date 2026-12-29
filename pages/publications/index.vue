<template>
  <div />
</template>

<script setup lang="ts">
// Publications are not part of this site. The route is excluded from prerender
// (nitro.prerender.ignore in nuxt.config.ts); this override only makes the
// page 404 in dev and on SSR hosts instead of rendering the layer's listing.
throw createError({ statusCode: 404, statusMessage: "Not Found", fatal: true });
</script>
