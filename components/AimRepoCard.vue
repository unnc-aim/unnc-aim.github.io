<template>
  <!--
    One repository row (open-source strip and controller cluster). The parent
    sets the reveal classes and the stagger index through attribute fallthrough
    (`class="aim-reveal aim-hover" :style="{ '--i': n }"`).
  -->
  <article class="aim-row">
    <!-- Stretched link: the whole row opens the project page; the GitHub /
         upstream links are siblings (never nested <a>). -->
    <NuxtLink
      :to="project._path || '/projects'"
      class="aim-row__link"
      :aria-label="project.title"
    />

    <div class="aim-row__head">
      <h3 class="aim-h3 aim-row__title">{{ project.title }}</h3>
      <p class="aim-row__meta">
        <span>{{ repoName(project.repo) }}</span>
        <span v-if="project.license"> · {{ project.license }}</span>
      </p>
    </div>

    <div class="aim-row__body">
      <p v-if="project.description" class="aim-row__desc">
        {{ project.description }}
      </p>
      <p v-if="maintainers.length" class="aim-row__maintainers">
        {{ t("aim.oss.maintainedBy") }} {{ maintainers.join(", ") }}
      </p>
    </div>

    <div class="aim-row__side">
      <p v-if="project.creditType || project.owner" class="aim-row__credit">
        <span v-if="project.owner">{{ ownerLabel(project.owner) }}</span>
        <span v-if="project.owner && project.creditType"> · </span>
        <span v-if="project.creditType">{{
          creditLabel(project.creditType)
        }}</span>
        <a
          v-if="project.creditUrl"
          :href="project.creditUrl"
          target="_blank"
          rel="noopener"
          >{{ t("aim.oss.creditUpstream") }} ↗</a
        >
      </p>
      <a
        v-if="project.repo"
        :href="project.repo"
        target="_blank"
        rel="noopener"
        class="aim-row__repo"
      >
        <AimIconGithub :size="14" />
        {{ t("aim.oss.github") }}
      </a>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { AimProjectCard } from "~/composables/useAimHomeData";

const props = defineProps<{ project: AimProjectCard }>();

const { t } = useI18n();

const repoName = (repo?: string) =>
  repo ? repo.replace(/\/+$/, "").split("/").pop() || repo : "";

const creditLabel = (type?: AimProjectCard["creditType"]) => {
  if (type === "fork") return t("aim.oss.creditFork");
  if (type === "vendored") return t("aim.oss.creditVendored");
  return t("aim.oss.creditOriginal");
};

const ownerLabel = (owner: string) => t(`aim.oss.owner.${owner}`);

/** First three names, then "+n" — the full list is on the project page. */
const maintainers = computed<string[]>(() => {
  const names = (props.project.maintainers || []).filter(
    (n): n is string => typeof n === "string" && n.trim() !== "",
  );
  if (names.length <= 3) return names;
  return [
    ...names.slice(0, 3),
    t("aim.oss.moreMaintainers", { n: names.length - 3 }),
  ];
});
</script>

<style scoped>
.aim-row {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 6fr) minmax(0, 3fr);
  gap: var(--spacing-lg);
  padding: var(--spacing-md) var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast);
}

.aim-row.aim-row:hover,
.aim-row.aim-row:focus-within {
  background: var(--color-primary);
  color: var(--color-bg);
}

.aim-row__link {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.aim-row a {
  color: inherit;
  text-decoration: none;
}

.aim-row__head {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.aim-row__title {
  overflow-wrap: anywhere;
}

.aim-row__meta {
  margin: 0;
  font: 400 0.8125rem/1.5 var(--font-mono);
  color: var(--color-text-muted);
}

.aim-row__body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.aim-row__desc {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-text);
}

.aim-row__maintainers {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.aim-row__side {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-xs);
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.aim-row__credit {
  margin: 0;
}

.aim-row__credit a {
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 3px;
}

.aim-row__repo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-primary);
}

.aim-row__repo:hover {
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 3px;
}

.aim-row:hover :is(.aim-row__meta, .aim-row__desc, .aim-row__maintainers),
.aim-row:focus-within
  :is(.aim-row__meta, .aim-row__desc, .aim-row__maintainers) {
  color: inherit;
  opacity: 0.85;
}

.aim-row:hover .aim-row__side,
.aim-row:focus-within .aim-row__side,
.aim-row:hover .aim-row__repo,
.aim-row:focus-within .aim-row__repo,
.aim-row:hover .aim-row__title,
.aim-row:focus-within .aim-row__title {
  color: inherit;
}

@media (max-width: 1023px) {
  .aim-row {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-sm);
  }
}
</style>
