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
          :overline="t('news.overline')"
          :title="t('home.latestNews')"
          :intro="t('home.newsDescription')"
          index="08 / 09"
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
.aim-news {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-lg);
}

.aim-news > * {
  display: flex;
}

.aim-news :deep(.news-card) {
  flex: 1;
}

.aim-news__foot {
  margin-top: var(--spacing-2xl);
}

@media (max-width: 1023px) {
  .aim-news {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 599px) {
  .aim-news {
    grid-template-columns: 1fr;
  }
}
</style>
