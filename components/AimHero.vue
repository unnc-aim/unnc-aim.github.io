<template>
  <section id="top" class="aim-hero" :class="{ 'is-loaded': loaded }">
    <AimTriangleField />
    <div class="aim-hero__scrim" aria-hidden="true" />
    <div class="container aim-hero__inner">
      <p class="aim-tag aim-hero__tag">{{ t("aim.hero.badge") }}</p>
      <h1 class="sr-only">{{ t("aim.hero.titleSr") }}</h1>

      <div class="aim-hero__words" aria-hidden="true">
        <span class="aim-mega aim-mega--outline">{{
          t("aim.hero.wordOutline")
        }}</span>
        <span class="aim-mega aim-mega--solid">{{
          t("aim.hero.wordSolid")
        }}</span>
      </div>

      <div class="aim-hero__bottom">
        <!-- Bilingual poster: both lines always show; the active locale's comes first and larger. -->
        <p
          v-for="line in taglines"
          :key="line.lang"
          class="aim-lead aim-hero__lead"
          :lang="line.lang"
          :class="{ 'aim-lead--secondary': !line.primary }"
        >
          {{ t(line.key) }}
        </p>
        <div class="aim-rule aim-hero__rule" aria-hidden="true" />
        <div class="aim-hero__actions">
          <a
            href="#teams"
            class="aim-btn aim-btn--onbrand aim-btn--solid"
            style="--i: 0"
            >{{ t("aim.hero.ctaTeams") }}</a
          >
          <a
            href="#robots"
            class="aim-btn aim-btn--onbrand aim-btn--outline"
            style="--i: 1"
            >{{ t("aim.hero.ctaRobots") }}</a
          >
          <a
            href="https://github.com/unnc-aim"
            target="_blank"
            rel="noopener"
            class="aim-btn aim-btn--onbrand aim-btn--outline"
            style="--i: 2"
          >
            <AimIconGithub :size="16" />
            {{ t("aim.hero.ctaGithub") }}
          </a>
        </div>
      </div>

      <div class="aim-hero__sig">
        <AimWordmark :width="200" surface="brand" decorative />
        <span class="aim-hero__index">01 / 09</span>
      </div>
    </div>

    <a href="#honours" class="aim-hero__scroll"
      >{{ t("aim.hero.scroll") }} <span aria-hidden="true">↓</span></a
    >
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const { t } = useI18n();
const locale = useActiveLocale();
const enFirst = computed(() => locale.value !== "zh-CN");
const taglines = computed(() => {
  const en = { lang: "en", key: "aim.hero.taglineEn", primary: enFirst.value };
  const zh = {
    lang: "zh-CN",
    key: "aim.hero.taglineZh",
    primary: !enFirst.value,
  };
  return enFirst.value ? [en, zh] : [zh, en];
});

const loaded = ref(false);
let raf1 = 0;
let raf2 = 0;
let timer = 0;

onMounted(() => {
  // Flip the entrance transitions once the initial (hidden) styles have painted.
  raf1 = requestAnimationFrame(() => {
    raf2 = requestAnimationFrame(() => {
      loaded.value = true;
    });
  });
  // Safety net: rAF never fires in a background tab or a throttled webview, and
  // the content must not stay hidden until the user happens to look at the page.
  timer = window.setTimeout(() => {
    loaded.value = true;
  }, 400);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf1);
  cancelAnimationFrame(raf2);
  window.clearTimeout(timer);
});
</script>

<style scoped>
.aim-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100svh;
  padding-top: var(--header-height);
  background: var(--surface-brand);
  color: var(--color-on-brand);
  overflow: clip;
}

/* Blueprint guides — painted after the opaque canvas, so an ::after. */
.aim-hero::after {
  content: "";
  position: absolute;
  inset: calc(var(--header-height) + var(--spacing-lg)) var(--aim-guide)
    var(--spacing-lg);
  border: 1px dashed color-mix(in srgb, var(--color-on-brand) 30%, transparent);
  pointer-events: none;
}

/*
  Scrim: triangles fade out towards the text column so the lead and the
  buttons always sit on the brand surface, and a radial "clean zone" keeps the
  wordmark signature legible (mode-aware through tokens). The mega words sit
  beyond the scrim on purpose — they blend with the facets (see _theme.css).
*/
.aim-hero__scrim {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(
      230px 110px at min(calc(100% - 116px), calc(50% + 524px))
        calc(100% - 150px),
      var(--surface-brand) 55%,
      transparent 100%
    ),
    linear-gradient(
      90deg,
      var(--surface-brand) 0%,
      var(--surface-brand) 40%,
      color-mix(in srgb, var(--surface-brand) 70%, transparent) 56%,
      transparent 72%
    );
}

/* position: relative (no z-index) — paints after the canvas in the same
   stacking context, so it stays above it without isolating anything. */
.aim-hero__inner {
  position: relative;
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "tag ."
    "words words"
    "bottom sig";
  align-items: end;
  row-gap: var(--spacing-xl);
  padding-top: var(--spacing-2xl);
  padding-bottom: 5rem; /* leaves room for the scroll hint */
}

/* On the brand surface the tag block inverts: white block, ink text. */
.aim-hero .aim-tag {
  background: var(--color-on-brand);
  color: var(--surface-brand);
}

.aim-hero__tag {
  grid-area: tag;
  justify-self: start;
}

.aim-hero__words {
  grid-area: words;
  align-self: end;
}

.aim-hero__bottom {
  grid-area: bottom;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-md);
  max-width: 640px;
}

.aim-hero__lead {
  margin: 0;
  color: var(--color-on-brand);
}

.aim-hero__lead.aim-lead--secondary {
  font-size: 1rem;
  color: var(--color-on-brand-muted);
}

.aim-hero__rule {
  width: min(100%, 480px);
  border-top-color: color-mix(in srgb, var(--color-on-brand) 40%, transparent);
}

.aim-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-xs);
}

/* The outline variant gets an opaque brand fill so triangles never cross it. */
.aim-hero .aim-btn--outline {
  background: var(--surface-brand);
}

.aim-hero__sig {
  grid-area: sig;
  justify-self: end;
  align-self: end;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--spacing-xs);
}

.aim-hero__index {
  font: 500 0.75rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--color-on-brand-muted);
}

.aim-hero__scroll {
  position: absolute;
  left: max(var(--aim-guide), calc((100% - 1280px) / 2 + var(--spacing-md)));
  bottom: var(--spacing-lg);
  font: 500 0.75rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-on-brand-muted);
  text-decoration: none;
}

.aim-hero__scroll:hover {
  color: var(--color-on-brand);
}

@media (max-width: 768px) {
  .aim-hero__scrim {
    background: linear-gradient(
      180deg,
      transparent 0%,
      transparent 16%,
      color-mix(in srgb, var(--surface-brand) 72%, transparent) 32%,
      var(--surface-brand) 40%
    );
  }

  .aim-hero__inner {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      "tag"
      "words"
      "bottom";
    row-gap: var(--spacing-lg);
    padding-top: var(--spacing-lg);
    padding-bottom: var(--spacing-lg);
  }

  /* The header already shows the wordmark on phones, and the tag block
     spans the full width — no room for the signature and its index. */
  .aim-hero__sig {
    display: none;
  }

  .aim-hero__words {
    margin-top: var(--spacing-xl);
  }

  .aim-hero__bottom {
    max-width: none;
  }

  .aim-hero__actions {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }

  .aim-hero__actions .aim-btn {
    width: 100%;
  }

  .aim-hero__scroll {
    display: none;
  }
}
</style>
