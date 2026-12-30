<template>
  <section
    id="teams"
    class="aim-sec aim-sec--stripe aim-reveal aim-reveal--bare"
  >
    <div class="container">
      <figure class="aim-photo aim-groups__photo aim-reveal">
        <ProgressiveImage
          :src="withBase('images/team-2024-fujian.jpg')"
          :alt="t('aim.photo.team.alt')"
          mode="fluid"
          :bordered="false"
        />
        <figcaption>{{ t("aim.photo.team.caption") }}</figcaption>
      </figure>

      <AimSectionHeader
        :overline="t('aim.groups.overline')"
        :title="t('aim.groups.title')"
        :intro="t('aim.groups.intro')"
        index="03 / 09"
      />

      <div class="aim-groups">
        <article
          v-for="(group, i) in groups"
          :key="group.key"
          class="aim-cell aim-reveal aim-hover"
          :style="{ '--i': i }"
        >
          <svg
            class="aim-cell__tri"
            viewBox="0 0 100 100"
            aria-hidden="true"
            focusable="false"
          >
            <polygon
              points="50,14 86,86 14,86"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
            />
          </svg>
          <span class="aim-cell__index" aria-hidden="true">{{
            String(i + 1).padStart(2, "0")
          }}</span>
          <NuxtLink :to="`/members/${group.key}`" class="aim-tag aim-cell__tag">
            {{ t(group.label)
            }}<span class="aim-cell__alt">{{ t(group.nameAlt) }}</span>
          </NuxtLink>
          <dl class="aim-cell__list">
            <div class="aim-cell__row">
              <dt>{{ t("aim.groups.duty") }}</dt>
              <dd>{{ t(group.duty) }}</dd>
            </div>
            <div class="aim-cell__row">
              <dt>{{ t("aim.groups.output") }}</dt>
              <dd>{{ t(group.output) }}</dd>
            </div>
            <div class="aim-cell__row">
              <dt>{{ t("aim.groups.stack") }}</dt>
              <dd>{{ t(group.stack) }}</dd>
            </div>
            <div class="aim-cell__row">
              <dt>{{ t("aim.groups.topics") }}</dt>
              <dd>
                <ul class="aim-chips">
                  <li v-for="topic in topics(group)" :key="topic">
                    {{ topic }}
                  </li>
                </ul>
              </dd>
            </div>
          </dl>
          <NuxtLink :to="`/members/${group.key}`" class="aim-cell__cta">
            {{ t("aim.groups.members") }} <span aria-hidden="true">→</span>
          </NuxtLink>
        </article>
      </div>

      <div class="aim-reveal aim-groups__foot">
        <p class="aim-note">{{ t("aim.groups.note") }}</p>
        <NuxtLink to="/members" class="aim-btn aim-btn--outline">{{
          t("aim.groups.cta")
        }}</NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AimGroup } from "~/composables/useAimHomeData";

defineProps<{ groups: AimGroup[] }>();

const { t } = useI18n();
const { withBase } = useAimBase();

/** "AIMEtherCat, STM32" / "AIMEtherCat、STM32" → chips (either separator). */
const topics = (group: AimGroup) =>
  t(group.topics)
    .split(/[,，、]/)
    .map((s) => s.trim())
    .filter(Boolean);
</script>

<style scoped>
.aim-groups__photo {
  max-width: min(100%, calc(76vh * 1.5));
  margin: 0 auto var(--spacing-3xl);
}

/* Blueprint grid: dashed rules only, no card backgrounds. */
.aim-groups {
  display: grid;
  /* Five groups: three cells on the first row, two wider ones below. */
  grid-template-columns: repeat(6, minmax(0, 1fr));
  border-top: 2px dashed var(--aim-grid);
  border-left: 2px dashed var(--aim-grid);
}

.aim-cell {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  border-right: 2px dashed var(--aim-grid);
  border-bottom: 2px dashed var(--aim-grid);
}

.aim-cell.aim-cell:hover,
.aim-cell.aim-cell:focus-within {
  background: var(--color-primary);
  color: var(--color-bg);
}

.aim-cell__tri {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
  width: 28px;
  height: 28px;
  color: var(--aim-grid);
  transition: color var(--transition-fast);
}

.aim-cell:hover .aim-cell__tri,
.aim-cell:focus-within .aim-cell__tri {
  color: currentColor;
}

.aim-cell__index {
  font-family: var(--font-display);
  font-size: 2.25rem;
  line-height: 1;
  color: var(--aim-gray);
}

.aim-cell__tag {
  align-self: flex-start;
  text-decoration: none;
}

.aim-cell__alt {
  margin-left: 0.45em;
  font-weight: 500;
  opacity: 0.8;
}

.aim-cell:hover .aim-cell__tag,
.aim-cell:focus-within .aim-cell__tag {
  background: var(--color-bg);
  color: var(--color-primary);
}

.aim-cell__list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin: 0;
}

.aim-cell__row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 0.9375rem;
  line-height: 1.5;
}

.aim-cell__row dt {
  font: 500 0.6875rem/1.7 var(--font-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.aim-cell__row dd {
  margin: 0;
}

.aim-cell:hover .aim-cell__row dt,
.aim-cell:focus-within .aim-cell__row dt {
  color: inherit;
  opacity: 0.8;
}

.aim-chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin: 0;
  padding: 0;
}

.aim-chips li {
  position: static;
  margin: 0;
  padding: 2px 8px;
  font: 500 0.75rem/1.5 var(--font-mono);
  border: 1px solid var(--color-border);
}

.aim-chips li::before {
  content: none !important;
}

.aim-cell:hover .aim-chips li,
.aim-cell:focus-within .aim-chips li {
  border-color: currentColor;
}

/* per-group link to the member listing; the flex column parks it at the bottom */
.aim-cell__cta {
  margin-top: auto;
  padding-top: var(--spacing-md);
  border-top: 1px dashed var(--color-border);
  font: 600 0.8125rem/1.5 var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  text-decoration: none;
  color: var(--color-primary);
}

.aim-cell__cta:hover,
.aim-cell__cta:focus-visible {
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 3px;
}

.aim-cell:hover .aim-cell__cta,
.aim-cell:focus-within .aim-cell__cta {
  color: inherit;
  border-top-color: currentColor;
}

.aim-groups__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-lg);
  margin-top: var(--spacing-2xl);
}

.aim-groups > .aim-cell:nth-child(-n + 3) {
  grid-column: span 2;
}

.aim-groups > .aim-cell:nth-child(n + 4) {
  grid-column: span 3;
}

@media (max-width: 1023px) {
  .aim-groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* The fifth cell would otherwise sit alone in the left column. */
  .aim-groups > .aim-cell:nth-child(n + 4) {
    grid-column: auto;
  }

  .aim-groups > .aim-cell:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
}

@media (max-width: 599px) {
  .aim-groups {
    grid-template-columns: 1fr;
  }
}
</style>
