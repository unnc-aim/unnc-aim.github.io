<template>
  <section
    id="teams"
    class="aim-sec aim-sec--stripe aim-reveal aim-reveal--bare"
  >
    <div class="container">
      <AimSectionHeader
        :title="t('aim.groups.title')"
        :intro="t('aim.groups.intro')"
      />

      <div class="aim-groups">
        <article
          v-for="group in groups"
          :key="group.key"
          class="aim-cell aim-reveal aim-hover"
        >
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
              <dd>{{ topics(group).join(" · ") }}</dd>
            </div>
          </dl>
          <NuxtLink :to="`/members/${group.key}`" class="aim-cell__cta">
            {{ t("aim.groups.members") }}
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

/** "AIMEtherCat, STM32" / "AIMEtherCat、STM32" → list items (either separator). */
const topics = (group: AimGroup) =>
  t(group.topics)
    .split(/[,，、]/)
    .map((s) => s.trim())
    .filter(Boolean);
</script>

<style scoped>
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
  gap: var(--spacing-lg);
  padding: var(--spacing-lg);
  border-right: 2px dashed var(--aim-grid);
  border-bottom: 2px dashed var(--aim-grid);
}

.aim-cell.aim-cell:hover,
.aim-cell.aim-cell:focus-within {
  background: var(--color-primary);
  color: var(--color-bg);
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
  font-size: 0.8125rem;
  line-height: 1.7;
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
