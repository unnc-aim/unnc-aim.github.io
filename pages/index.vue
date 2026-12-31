<template>
  <div ref="root" class="aim-home">
    <AimHero />
    <AimHonours :rows="AIM_HONOURS" />
    <AimGroups :groups="AIM_GROUPS" />
    <AimRobotGrid :robots="AIM_ROBOTS" />
    <AimControllers />
    <AimOssGrid :projects="highlights ?? []" />
    <AimTraining :nodes="AIM_TRAINING_NODES" />

    <section
      v-if="latestNews?.length"
      id="news"
      class="aim-sec aim-sec--stripe aim-reveal aim-reveal--bare"
    >
      <div class="container">
        <AimSectionHeader
          :title="t('home.latestNews')"
          :intro="t('home.newsDescription')"
        />
        <div class="aim-news">
          <div
            v-for="(item, i) in latestNews"
            :key="item._path"
            class="aim-reveal"
            :style="{ '--i': i }"
          >
            <NewsCard :news="item" />
          </div>
        </div>
        <div class="aim-reveal aim-news__foot">
          <NuxtLink to="/news" class="aim-btn aim-btn--outline">{{
            t("home.viewAllNews")
          }}</NuxtLink>
        </div>
      </div>
    </section>

    <AimJoin />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initReveal } from "../composables/useReveal";
import {
  AIM_GROUPS,
  AIM_HONOURS,
  AIM_ROBOTS,
  AIM_TRAINING_NODES,
  type AimProjectCard,
} from "../composables/useAimHomeData";

const { t } = useI18n();
const root = ref<HTMLElement | null>(null);

const _locale = useActiveLocale();
const _defaultLocale = useDefaultLocale();
const _localeOrder = useLocaleOrder();

// Three newest news posts (merged per locale, like the /news listing).
const { data: latestNews } = await useAsyncData(
  `aim-home-news-${_locale.value}`,
  async () => {
    const docs = await queryContent("/news")
      .where({ _hidden: { $ne: true } })
      .sort({ date: -1 })
      .where({ _extension: "md" })
      .find();
    return mergeByPath(docs, _locale.value, _defaultLocale, _localeOrder.value)
      .filter((d) => typeof d.date === "string")
      .slice(0, 3);
  },
  { watch: [_locale] },
);

// Open-source highlights: project documents flagged `home: true`, by `order`.
const { data: highlights } = await useAsyncData(
  `aim-home-projects-${_locale.value}`,
  async () => {
    const docs = await queryContent("/projects")
      .where({ _hidden: { $ne: true } })
      .where({ _extension: "md" })
      .find();
    return mergeByPath(docs, _locale.value, _defaultLocale, _localeOrder.value)
      .filter((d) => d.home === true)
      .sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99))
      .slice(0, 12) as unknown as AimProjectCard[];
  },
  { watch: [_locale] },
);

let stopReveal: (() => void) | null = null;
onMounted(() => {
  if (root.value) stopReveal = initReveal(root.value);
});
onBeforeUnmount(() => stopReveal?.());

useHead(() => ({
  title: t("aim.meta.title"),
  meta: [
    {
      property: "og:image",
      content: "https://aim.unnc.space/images/og-cover.png",
    },
  ],
}));
</script>

<style scoped>
/* News as a ledger: date | title and excerpt, hairline rows instead of cards. */
.aim-news {
  border-top: 1px solid var(--color-primary);
}

.aim-news > * {
  display: block;
  border-bottom: 1px solid var(--color-border);
}

.aim-news :deep(article.news-card.news-card) {
  display: grid;
  grid-template-columns: minmax(0, 11rem) minmax(0, 1fr);
  column-gap: var(--spacing-lg);
  row-gap: var(--spacing-xs);
  padding: var(--spacing-md) 0;
  background: transparent;
  border: 0;
}

.aim-news :deep(article.news-card.news-card:hover) {
  border: 0;
  box-shadow: none;
  background: var(--color-bg-alt);
}

.aim-news :deep(.news-card__date) {
  grid-column: 1;
  grid-row: 1 / span 3;
}

.aim-news :deep(.news-card__link),
.aim-news :deep(.news-card__excerpt),
.aim-news :deep(.news-card__tags) {
  grid-column: 2;
}

.aim-news__foot {
  margin-top: var(--spacing-2xl);
}

@media (max-width: 599px) {
  .aim-news :deep(article.news-card.news-card) {
    grid-template-columns: 1fr;
  }

  .aim-news :deep(.news-card__date) {
    grid-row: auto;
  }

  .aim-news :deep(.news-card__link),
  .aim-news :deep(.news-card__excerpt),
  .aim-news :deep(.news-card__tags) {
    grid-column: 1;
  }
}
</style>
