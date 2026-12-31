<template>
  <section id="robots" class="aim-sec aim-reveal aim-reveal--bare">
    <div class="container">
      <AimSectionHeader
        class="aim-robots__head"
        :title="t('aim.robots.title')"
        :intro="t('aim.robots.intro')"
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

      <!-- A plain ledger: one robot per row, no cards. -->
      <ul class="aim-ledger">
        <li
          v-for="robot in robots"
          :key="robot.name"
          class="aim-ledger__row aim-reveal"
        >
          <h3 class="aim-h3 aim-ledger__name">{{ t(robot.name) }}</h3>
          <p class="aim-ledger__alt">{{ t(robot.nameAlt) }}</p>
          <p class="aim-ledger__desc">{{ t(robot.desc) }}</p>
        </li>
      </ul>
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
.aim-ledger {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--color-primary);
}

/* the theme's ink-square list markers are for prose lists, not this ledger */
.aim-ledger__row {
  position: static;
}

.aim-ledger__row::before {
  content: none !important;
}

.aim-ledger__row {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr) minmax(0, 7fr);
  gap: var(--spacing-lg);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--color-border);
}

.aim-ledger__name {
  overflow-wrap: anywhere;
}

.aim-ledger__alt {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--color-text-muted);
}

.aim-ledger__desc {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-text);
}

@media (max-width: 1023px) {
  /* The sentry photo stacks above the heading on narrow screens. */
  .aim-robots__head :deep(.aim-sec__aside) {
    order: -1;
  }

  .aim-ledger__row {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-xs);
  }
}
</style>
