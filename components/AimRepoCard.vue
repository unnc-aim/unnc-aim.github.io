<template>
  <!--
    One repository card (open-source strip and controller cluster). The parent
    sets the reveal classes and the stagger index through attribute fallthrough
    (`class="aim-reveal aim-hover" :style="{ '--i': n }"`).
  -->
  <article class="aim-card">
    <!-- Stretched link: the whole card opens the project page; the
         GitHub / upstream links below are siblings (never nested <a>). -->
    <NuxtLink
      :to="project._path || '/projects'"
      class="aim-card__link"
      :aria-label="project.title"
    />

    <p class="aim-card__meta">
      <span>{{ repoName(project.repo) }}</span>
      <span v-if="project.license"> · {{ project.license }}</span>
    </p>
    <h3 class="aim-h3 aim-card__title">{{ project.title }}</h3>
    <p v-if="project.description" class="aim-card__desc">
      {{ project.description }}
    </p>

    <p
      v-if="project.creditType || project.owner"
      class="aim-card__credit"
      :class="creditClass"
    >
      <span v-if="project.creditType">{{
        creditLabel(project.creditType)
      }}</span>
      <a
        v-if="project.creditUrl"
        :href="project.creditUrl"
        target="_blank"
        rel="noopener"
      >
        <span aria-hidden="true">↑</span> {{ t("aim.oss.creditUpstream") }}
      </a>
      <span v-if="project.owner" class="aim-card__owner">{{
        ownerLabel(project.owner)
      }}</span>
    </p>

    <p v-if="maintainers.length" class="aim-card__maintainers">
      <span class="aim-card__maintainers-label">{{
        t("aim.oss.maintainedBy")
      }}</span>
      <span>{{ maintainers.join(" · ") }}</span>
    </p>

    <ul v-if="project.tags?.length" class="aim-card__tags">
      <li v-for="tag in project.tags.slice(0, 4)" :key="tag">{{ tag }}</li>
    </ul>

    <div class="aim-card__foot">
      <NuxtLink :to="project._path || '/projects'"
        >{{ t("aim.oss.details") }} <span aria-hidden="true">→</span></NuxtLink
      >
      <a
        v-if="project.repo"
        :href="project.repo"
        target="_blank"
        rel="noopener"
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

const creditClass = computed(() =>
  props.project.creditType
    ? `aim-card__credit--${props.project.creditType}`
    : "",
);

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
.aim-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  min-height: 260px;
  padding: var(--spacing-lg);
  background: var(--color-bg);
  border: 1px solid var(--color-primary);
}

.aim-card.aim-card:hover,
.aim-card.aim-card:focus-within {
  background: var(--color-primary);
  color: var(--color-bg);
  box-shadow: var(--shadow-lg);
}

.aim-card__link {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.aim-card a {
  color: inherit;
  text-decoration: none;
}

.aim-card__meta {
  margin: 0;
  font: 500 0.75rem/1.5 var(--font-mono);
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
}

.aim-card__title {
  overflow-wrap: anywhere;
}

.aim-card__desc {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-text-muted);
}

.aim-card__credit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-sm);
  margin: var(--spacing-xs) 0 0;
  font: 600 0.6875rem/1.5 var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.aim-card__credit > span {
  padding: 2px 8px;
  background: var(--color-primary);
  color: var(--color-bg);
}

.aim-card__credit--fork > span,
.aim-card__credit--vendored > span,
.aim-card__credit .aim-card__owner {
  background: transparent;
  color: inherit;
  border: 1px dashed currentColor;
}

.aim-card__credit a {
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 3px;
}

.aim-card__maintainers {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--spacing-sm);
  align-items: baseline;
  margin: 0;
  font: 500 0.75rem/1.5 var(--font-mono);
  color: var(--color-text-muted);
}

/* the label always takes its own line, so short and long lists align alike */
.aim-card__maintainers-label {
  flex-basis: 100%;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.aim-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin: var(--spacing-xs) 0 0;
  padding: 0;
}

.aim-card__tags li {
  position: static;
  margin: 0;
  padding: 2px 8px;
  font: 500 0.75rem/1.5 var(--font-mono);
  border: 1px solid var(--color-border);
}

.aim-card__tags li::before {
  content: none !important;
}

.aim-card__foot {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-md);
  margin-top: auto;
  padding-top: var(--spacing-md);
  border-top: 1px dashed var(--color-border);
  font: 600 0.8125rem/1.5 var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.aim-card__foot a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-primary);
}

.aim-card__foot a:hover {
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 3px;
}

.aim-card:hover .aim-card__meta,
.aim-card:focus-within .aim-card__meta,
.aim-card:hover .aim-card__desc,
.aim-card:focus-within .aim-card__desc,
.aim-card:hover .aim-card__maintainers,
.aim-card:focus-within .aim-card__maintainers,
.aim-card:hover .aim-card__tags li,
.aim-card:focus-within .aim-card__tags li {
  color: inherit;
  opacity: 0.85;
}

.aim-card:hover .aim-card__tags li,
.aim-card:focus-within .aim-card__tags li {
  border-color: currentColor;
  opacity: 0.7;
}

.aim-card:hover .aim-card__credit > span,
.aim-card:focus-within .aim-card__credit > span {
  background: var(--color-bg);
  color: var(--color-primary);
}

.aim-card:hover .aim-card__credit--fork > span,
.aim-card:focus-within .aim-card__credit--fork > span,
.aim-card:hover .aim-card__credit--vendored > span,
.aim-card:focus-within .aim-card__credit--vendored > span,
.aim-card:hover .aim-card__credit .aim-card__owner,
.aim-card:focus-within .aim-card__credit .aim-card__owner {
  background: transparent;
  color: inherit;
}

.aim-card:hover .aim-card__foot,
.aim-card:focus-within .aim-card__foot {
  border-top-color: currentColor;
}

.aim-card:hover .aim-card__foot a,
.aim-card:focus-within .aim-card__foot a {
  color: inherit;
}

/* the global h3 colour would otherwise stay ink on the ink card */
.aim-card:hover .aim-card__title,
.aim-card:focus-within .aim-card__title {
  color: inherit;
}
</style>
