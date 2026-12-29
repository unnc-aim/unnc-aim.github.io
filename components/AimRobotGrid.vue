<template>
  <section id="robots" class="aim-sec aim-reveal aim-reveal--bare">
    <div class="container">
      <AimSectionHeader
        class="aim-robots__head"
        :overline="t('aim.robots.overline')"
        :title="t('aim.robots.title')"
        :intro="t('aim.robots.intro')"
        index="04 / 09"
        align="split"
      >
        <template #aside>
          <figure class="aim-photo aim-reveal">
            <ProgressiveImage
              :src="withBase('images/sentry-arena-2024.jpg')"
              :alt="t('aim.photo.sentry.alt')"
              mode="fluid"
              :bordered="false"
            />
            <figcaption>{{ t("aim.photo.sentry.caption") }}</figcaption>
          </figure>
        </template>
      </AimSectionHeader>

      <div class="aim-tiles">
        <article
          v-for="(robot, i) in robots"
          :key="robot.name"
          class="aim-tile aim-reveal aim-hover"
          :style="{ '--i': i % 4 }"
        >
          <div class="aim-tile__icon">
            <AimTriangleIcon
              :variant="(i + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8"
              :size="88"
            />
          </div>
          <div class="aim-tile__body">
            <h3 class="aim-h3 aim-tile__name">{{ t(robot.name) }}</h3>
            <p class="aim-mono aim-tile__alt">{{ t(robot.nameAlt) }}</p>
            <p class="aim-tile__desc">{{ t(robot.desc) }}</p>
          </div>
          <span class="aim-tile__index" aria-hidden="true">{{
            String(i + 1).padStart(2, "0")
          }}</span>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AimRobot } from "~/composables/useAimHomeData";

defineProps<{ robots: AimRobot[] }>();

const { t } = useI18n();
const { withBase } = useAimBase();
</script>

<style scoped>
.aim-tiles {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--spacing-lg);
}

.aim-tile {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: var(--spacing-lg);
  min-height: 320px;
  padding: var(--spacing-lg);
  border: 1px solid var(--color-border);
}

.aim-tile.aim-tile:hover,
.aim-tile.aim-tile:focus-within {
  background: var(--color-primary);
  color: var(--color-bg);
  border-color: var(--color-primary);
}

.aim-tile:hover :deep(.aim-tri__facet),
.aim-tile:focus-within :deep(.aim-tri__facet) {
  transform: scaleY(-1);
}

.aim-tile__name {
  margin-bottom: var(--spacing-xs);
}

.aim-tile__alt {
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-muted);
}

.aim-tile__desc {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-text-muted);
}

.aim-tile:hover .aim-tile__desc,
.aim-tile:hover .aim-tile__alt,
.aim-tile:focus-within .aim-tile__desc,
.aim-tile:focus-within .aim-tile__alt {
  color: inherit;
  opacity: 0.85;
}

.aim-tile:hover .aim-tile__name,
.aim-tile:focus-within .aim-tile__name {
  color: inherit;
}

.aim-tile__index {
  font: 500 0.75rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
}

@media (min-width: 1024px) {
  /* Rows are at least 4 : 5 of the column (container = min(100vw, 1280px)
     minus its 48 px padding and three 24 px gaps). A long one-liner grows the
     whole row — grid stretch then keeps every tile in that row the same height
     (an aspect-ratio on the tile would opt it out of stretching instead). */
  .aim-tiles {
    grid-auto-rows: minmax(calc((min(100vw, 1280px) - 120px) / 4 * 1.25), auto);
  }

  .aim-tile {
    min-height: 0;
  }
}

@media (max-width: 1023px) {
  .aim-tiles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* The sentry photo stacks above the heading on narrow screens. */
  .aim-robots__head :deep(.aim-sec__aside) {
    order: -1;
  }
}

@media (max-width: 599px) {
  .aim-tiles {
    grid-template-columns: 1fr;
  }
}
</style>
