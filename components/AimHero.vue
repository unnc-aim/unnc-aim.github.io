<template>
  <section id="top" class="aim-hero" :class="{ 'is-loaded': loaded }">
    <div class="container aim-hero__inner">
      <div class="aim-hero__main">
        <p class="aim-tag aim-hero__tag">{{ t("aim.hero.badge") }}</p>
        <h1 class="sr-only">{{ t("aim.hero.titleSr") }}</h1>

        <!-- Static poster words: "AIM" outlined, "ROBOTICS" solid. -->
        <div class="aim-hero__words" aria-hidden="true">
          <span class="aim-mega aim-mega--outline">{{
            t("aim.hero.wordOutline")
          }}</span>
          <span class="aim-mega aim-mega--solid">{{
            t("aim.hero.wordSolid")
          }}</span>
        </div>

        <!-- Bilingual poster: both lines always show; the active locale's comes first and larger. -->
        <div class="aim-hero__bottom">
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
              class="aim-hero__link"
              style="--i: 2"
            >
              <AimIconGithub :size="16" />
              {{ t("aim.hero.ctaGithub") }}
            </a>
          </div>
        </div>
      </div>

      <figure class="aim-photo aim-hero__photo">
        <ProgressiveImage
          :src="withBase('images/team-2024-fujian.jpg')"
          :alt="t('aim.photo.team.alt')"
          mode="fluid"
          :bordered="false"
        />
        <figcaption>{{ t("aim.photo.team.caption") }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const { t } = useI18n();
const locale = useActiveLocale();
const { withBase } = useAimBase();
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

// One short entrance: the hero's blocks fade up once `.is-loaded` is set.
const loaded = ref(false);
let raf1 = 0;
let raf2 = 0;
let timer = 0;

onMounted(() => {
  raf1 = requestAnimationFrame(() => {
    raf2 = requestAnimationFrame(() => {
      loaded.value = true;
    });
  });
  // rAF never fires in a background tab or a throttled webview; the content
  // must not stay hidden until the user happens to look at the page.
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
  min-height: min(100vh, 860px);
  min-height: min(100svh, 860px);
  padding-top: var(--header-height);
  background: var(--surface-brand);
  color: var(--color-on-brand);
  overflow: clip;
}

.aim-hero__inner {
  position: relative;
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  grid-template-areas:
    "main photo"
    "main photo";
  column-gap: var(--spacing-2xl);
  align-content: center;
  align-items: end;
  padding-top: var(--spacing-xl);
  padding-bottom: var(--spacing-2xl);
}

.aim-hero__main {
  grid-area: main;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-lg);
}

/* On the brand surface the tag block inverts: white block, ink text. */
.aim-hero .aim-tag {
  background: var(--color-on-brand);
  color: var(--surface-brand);
}

.aim-hero__words {
  line-height: 0.9;
}

.aim-hero .aim-mega {
  color: var(--color-on-brand);
  -webkit-text-stroke-color: var(--color-on-brand);
  font-size: clamp(3rem, 8vw, 8rem);
}

.aim-hero .aim-mega--outline {
  color: transparent;
}

.aim-hero__bottom {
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
  align-items: center;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-xs);
}

/* The outline variant gets an opaque brand fill so nothing shows through it. */
.aim-hero .aim-btn--outline {
  background: var(--surface-brand);
}

.aim-hero__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: var(--touch-target-size);
  padding: 0 var(--spacing-sm);
  font: 600 0.8125rem/1 var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-on-brand);
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 4px;
}

.aim-hero__link:hover {
  text-decoration-style: solid;
}

/* The team photograph: slightly desaturated at rest, full colour on hover
   (the shared .aim-photo rule). The caption takes the on-brand muted colour. */
.aim-hero__photo {
  grid-area: photo;
  margin: 0;
}

.aim-hero__photo :deep(figcaption) {
  color: var(--color-on-brand-muted);
  border-top-color: color-mix(in srgb, var(--color-on-brand) 40%, transparent);
}

/* entrance: gated by html.js so the content shows without JavaScript */
.js .aim-hero .aim-hero__main > *,
.js .aim-hero .aim-hero__photo {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity 0.6s var(--ease-out),
    transform 0.6s var(--ease-out);
  transition-delay: calc(var(--n, 0) * 90ms);
}

.js .aim-hero .aim-hero__tag {
  --n: 0;
}

.js .aim-hero .aim-hero__words {
  --n: 1;
}

.js .aim-hero .aim-hero__bottom {
  --n: 2;
}

.js .aim-hero .aim-hero__photo {
  --n: 3;
}

.js .aim-hero.is-loaded .aim-hero__main > *,
.js .aim-hero.is-loaded .aim-hero__photo {
  opacity: 1;
  transform: none;
}

@media (max-width: 768px) {
  .aim-hero {
    min-height: 0;
  }

  .aim-hero__inner {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      "main"
      "photo";
    row-gap: var(--spacing-xl);
    padding-top: var(--spacing-lg);
    padding-bottom: var(--spacing-lg);
  }

  .aim-hero__words {
    margin-top: var(--spacing-xs);
  }

  .aim-hero__bottom {
    max-width: none;
  }

  .aim-hero__actions {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }

  .aim-hero__actions .aim-btn,
  .aim-hero__link {
    width: 100%;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .js .aim-hero .aim-hero__main > *,
  .js .aim-hero .aim-hero__photo {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
