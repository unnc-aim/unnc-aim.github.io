<template>
  <section id="training" class="aim-sec aim-reveal aim-reveal--bare">
    <div class="container">
      <AimSectionHeader
        class="aim-training__head"
        :title="t('aim.training.title')"
        :intro="t('aim.training.intro')"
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
          <span class="aim-pipe__tag">{{ t("aim.training.core") }}</span>
          <span class="aim-pipe__tag aim-pipe__tag--last">{{
            t("aim.training.tracks")
          }}</span>
        </div>
        <div class="aim-pipe__track">
          <div class="aim-rule aim-pipe__line" aria-hidden="true" />
          <div v-for="node in nodes" :key="node.label" class="aim-node">
            <span class="aim-node__dot" aria-hidden="true" />
            <span class="aim-node__label">{{ t(node.label) }}</span>
            <p v-if="node.desc" class="aim-node__desc">{{ t(node.desc) }}</p>
          </div>
        </div>
      </div>

      <!-- Label | text rows: courseworks, finals, environment. -->
      <dl class="aim-blocks">
        <div class="aim-block aim-reveal" style="--i: 0">
          <dt>{{ t("aim.training.courseworks") }}</dt>
          <dd>{{ t("aim.training.courseworksText") }}</dd>
        </div>
        <div class="aim-block aim-reveal" style="--i: 1">
          <dt>{{ t("aim.training.finals") }}</dt>
          <dd>{{ t("aim.training.finalsText") }}</dd>
        </div>
        <div class="aim-block aim-reveal" style="--i: 2">
          <dt>{{ t("aim.training.env") }}</dt>
          <dd>{{ t("aim.training.envText") }}</dd>
        </div>
      </dl>

      <div class="aim-reveal aim-training__foot">
        <a
          href="https://github.com/unnc-aim/aim-rookie-courses"
          target="_blank"
          rel="noopener"
          class="aim-btn aim-btn--outline"
        >
          <AimIconGithub :size="16" />
          {{ t("aim.training.cta") }}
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
  margin-bottom: var(--spacing-md);
  font: 600 0.875rem/1.5 var(--font-body);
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
  margin: 0 0 var(--spacing-2xl);
  border-top: 1px solid var(--color-primary);
}

.aim-block {
  display: grid;
  grid-template-columns: 14rem minmax(0, 1fr);
  gap: var(--spacing-lg);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--color-border);
}

.aim-block dt {
  font-family: var(--font-display);
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--color-primary);
}

.aim-block dd {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text);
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

  .aim-block {
    grid-template-columns: 1fr;
    gap: var(--spacing-xs);
  }
}
</style>
