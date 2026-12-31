<template>
  <section id="controllers" class="aim-sec aim-reveal aim-reveal--bare">
    <div class="container">
      <AimSectionHeader
        :title="t('aim.controllers.title')"
        :intro="t('aim.controllers.intro')"
      />

      <div class="aim-list">
        <AimRepoCard
          v-for="(card, i) in cards"
          :key="card._path"
          :project="card"
          class="aim-reveal aim-hover"
          :style="{ '--i': i % 6 }"
        />
      </div>

      <div class="aim-reveal aim-controllers__foot">
        <p class="aim-note">{{ t("aim.controllers.note") }}</p>
        <NuxtLink
          to="/projects/controller-stack"
          class="aim-btn aim-btn--outline"
        >
          {{ t("aim.controllers.cta") }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import {
  AIM_CONTROLLERS,
  type AimProjectCard,
} from "~/composables/useAimHomeData";

const { t } = useI18n();

// Static i18n data resolved into the shape AimRepoCard renders, so the
// cluster re-translates with the locale like the rest of the home.
const cards = computed<AimProjectCard[]>(() =>
  AIM_CONTROLLERS.map((card) => ({
    _path: card.to,
    title: t(card.title),
    description: t(card.desc),
    repo: card.repo,
    license: card.license,
    owner: card.owner,
    maintainers: [t(card.maintainers)],
    creditType: "original",
  })),
);
</script>

<style scoped>
.aim-controllers__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-lg);
  margin-top: var(--spacing-2xl);
}
</style>
