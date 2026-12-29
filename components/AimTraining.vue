<template>
  <section id="training" class="aim-sec aim-reveal aim-reveal--bare">
    <div class="container">
      <AimSectionHeader
        class="aim-training__head"
        :overline="t('aim.training.overline')"
        :title="t('aim.training.title')"
        :intro="t('aim.training.intro')"
        index="07 / 09"
        align="split"
      >
        <template #aside>
          <figure class="aim-photo aim-reveal">
            <ProgressiveImage
              :src="withBase('images/prep-session-2024.jpg')"
              :alt="t('aim.training.photoAlt')"
              mode="fluid"
              :bordered="false"
            />
            <figcaption>{{ t("aim.training.photoCaption") }}</figcaption>
          </figure>
        </template>
      </AimSectionHeader>

      <!-- Dashed spine: five ink squares on a dashed rule that draws in on reveal -->
      <div class="aim-reveal aim-pipe">
        <div class="aim-pipe__tags" aria-hidden="true">
          <span class="aim-tag aim-pipe__tag">{{
            t("aim.training.core")
          }}</span>
          <span class="aim-tag aim-pipe__tag aim-pipe__tag--last">{{
            t("aim.training.tracks")
          }}</span>
        </div>
        <div class="aim-pipe__track">
          <div class="aim-rule aim-pipe__line" aria-hidden="true" />
          <div v-for="(node, i) in nodes" :key="node.label" class="aim-node">
            <span class="aim-node__dot" aria-hidden="true" />
            <span class="aim-node__index" aria-hidden="true">0{{ i + 1 }}</span>
            <span class="aim-node__label">{{ t(node.label) }}</span>
            <p v-if="node.desc" class="aim-node__desc">{{ t(node.desc) }}</p>
          </div>
        </div>
      </div>

      <div class="aim-blocks">
        <div class="aim-block aim-reveal" style="--i: 0">
          <span class="aim-tag">{{ t("aim.training.courseworks") }}</span>
          <p>{{ t("aim.training.courseworksText") }}</p>
        </div>
        <div class="aim-block aim-reveal" style="--i: 1">
          <span class="aim-tag">{{ t("aim.training.finals") }}</span>
          <p>{{ t("aim.training.finalsText") }}</p>
        </div>
        <div class="aim-block aim-reveal" style="--i: 2">
          <span class="aim-tag">{{ t("aim.training.env") }}</span>
          <p>{{ t("aim.training.envText") }}</p>
        </div>
      </div>

      <div class="aim-reveal aim-training__foot">
        <a
          href="https://github.com/unnc-aim/aim-rookie-courses"
          target="_blank"
          rel="noopener"
          class="aim-btn aim-btn--outline"
        >
          {{ t("aim.training.cta") }}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AimTrainNode } from "~/composables/useAimHomeData";

defineProps<{ nodes: AimTrainNode[] }>();

const { t } = useI18n();
const { withBase } = useAimBase();
</script>

<style scoped>
/* Photo on the left for this section (the aside slot is placed first). */
.aim-training__head :deep(.aim-sec__aside) {
  order: -1;
}

.aim-pipe {
  margin-bottom: var(--spacing-2xl);
}

.aim-pipe__tags,
.aim-pipe__track {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.aim-pipe__tags {
  margin-bottom: var(--spacing-lg);
}

.aim-pipe__tag {
  grid-column: 1 / span 4;
  justify-self: start;
}

.aim-pipe__tag--last {
  grid-column: 5;
}

.aim-pipe__track {
  position: relative;
  padding-top: var(--spacing-md);
}

.aim-pipe__line {
  position: absolute;
  top: calc(var(--spacing-md) + 6px);
  left: 10%;
  right: 10%;
  border-top-color: var(--color-primary);
}

.aim-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  text-align: center;
}

.aim-node__dot {
  width: 13px;
  height: 13px;
  margin-bottom: var(--spacing-sm);
  background: var(--color-primary);
}

.aim-node__index {
  font: 500 0.75rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
}

.aim-node__label {
  font-family: var(--font-display);
  font-size: 1.25rem;
  line-height: 1.2;
  color: var(--color-primary);
}

.aim-node__desc {
  margin: var(--spacing-xs) 0 0;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  text-align: left;
}

.aim-blocks {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-2xl);
}

.aim-block {
  display: grid;
  gap: var(--spacing-md);
  align-content: start;
  padding: var(--spacing-lg);
  border: 1px solid var(--color-primary);
}

.aim-block .aim-tag {
  justify-self: start;
}

.aim-block p {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text-muted);
}

@media (max-width: 1023px) {
  .aim-blocks {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  /* Vertical spine: the same dashed rule, drawn top to bottom. */
  .aim-pipe__tags {
    grid-template-columns: 1fr;
    gap: var(--spacing-xs);
  }

  .aim-pipe__tag,
  .aim-pipe__tag--last {
    grid-column: 1;
  }

  .aim-pipe__track {
    grid-template-columns: 1fr;
    padding-top: 0;
    padding-left: var(--spacing-lg);
  }

  .aim-pipe__track .aim-pipe__line.aim-rule {
    top: 6px;
    bottom: var(--spacing-lg);
    left: 6px;
    right: auto;
    width: 0;
    height: auto;
    border-top: 0;
    border-left: 2px dashed var(--color-primary);
    clip-path: inset(0 0 100% 0);
  }

  .aim-pipe.is-in .aim-pipe__track .aim-pipe__line.aim-rule {
    clip-path: inset(0);
  }

  .aim-pipe__track .aim-node {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--spacing-sm);
    margin-bottom: var(--spacing-md);
    text-align: left;
  }

  .aim-pipe__track .aim-node__dot {
    position: absolute;
    left: 0;
    width: 13px;
    height: 13px;
    margin: 0.35em 0 0;
  }

  .aim-pipe__track .aim-node__desc {
    flex-basis: 100%;
  }
}
</style>
