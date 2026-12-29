<template>
  <!--
    Override of the layer's error page: identical content, wrapped in
    <NuxtLayout> so the 404 keeps the site's header (navigation, language
    switcher, colour mode) and footer — the behaviour the layer's README
    describes ("header and footer preserved") that its own error.vue lacks.
  -->
  <NuxtLayout>
    <div class="error-page">
      <div class="error-page__content">
        <h1 class="error-page__code">{{ statusCode }}</h1>
        <h2 class="error-page__title">{{ t("error.notFound") }}</h2>
        <p class="error-page__description">{{ t("error.notFoundDesc") }}</p>
        <NuxtLink to="/" class="btn btn-primary">{{
          t("error.backHome")
        }}</NuxtLink>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{
  error: NuxtError;
}>();

const statusCode = computed(() => props.error?.statusCode || 404);

// The error page can render before vue-i18n is installed — e.g. an error during
// app initialization, when Nuxt recovers into the error boundary. `useI18n()`
// throws NOT_INSTALLED in that case and would blank the entire site, so access
// the instance defensively via the Nuxt app and fall back to plain English.
const nuxtApp = useNuxtApp();
const FALLBACK: Record<string, string> = {
  "error.notFound": "Page Not Found",
  "error.notFoundDesc": "The page you are looking for could not be found.",
  "error.backHome": "Back to Home",
};
const t = (key: string): string => {
  try {
    const i18n = nuxtApp.$i18n as { t?: (key: string) => string } | undefined;
    if (i18n && typeof i18n.t === "function") return i18n.t(key);
  } catch {
    // ignore — fall through to English fallback
  }
  return FALLBACK[key] ?? key;
};

// The layout (rendered by <NuxtLayout> below) registers its own site title
// after this component, so a plain `title` would lose; a titleTemplate is
// applied to whatever title resolves and keeps the status code in the tab.
useHead({
  titleTemplate: () => `${statusCode.value} - Page Not Found`,
});
</script>

<style scoped>
.error-page {
  display: flex;
  align-items: center;
  justify-content: center;
  /* Below the fixed header; with the footer below, 70 vh keeps the content
     centred in the first screen without forcing a scroll. */
  padding: calc(var(--header-height, 80px) + var(--spacing-4xl, 6rem))
    var(--spacing-lg, 1.5rem) var(--spacing-4xl, 6rem);
  text-align: center;
  min-height: 70vh;
  width: 100%;
}

.error-page__content {
  max-width: 480px;
}

.error-page__code {
  font-family: var(--font-display);
  font-size: 8rem;
  font-weight: 900;
  line-height: 1;
  /* This numeral is the page's h1: the layer's opacity 0.3 left it at ~1.7:1. */
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-md);
}

.error-page__title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
}

.error-page__description {
  font-size: 1rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: var(--spacing-2xl);
}
</style>
