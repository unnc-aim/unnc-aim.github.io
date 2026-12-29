<template>
  <section
    id="opensource"
    class="aim-sec aim-sec--stripe aim-reveal aim-reveal--bare"
  >
    <div class="container">
      <AimSectionHeader
        :overline="t('aim.oss.overline')"
        :title="t('aim.oss.title')"
        :intro="t('aim.oss.intro')"
        index="06 / 09"
      />

      <div v-if="projects.length" class="aim-cards">
        <AimRepoCard
          v-for="(project, i) in projects"
          :key="project._path"
          :project="project"
          class="aim-reveal aim-hover"
          :style="{ '--i': i % 3 }"
        />
      </div>

      <div class="aim-reveal aim-cards__foot">
        <NuxtLink to="/projects" class="aim-btn aim-btn--solid">{{
          t("aim.oss.viewAll")
        }}</NuxtLink>
        <p class="aim-note">
          <a
            href="https://github.com/unnc-aim"
            target="_blank"
            rel="noopener"
            >{{ t("aim.oss.org") }}</a
          >
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AimProjectCard } from "~/composables/useAimHomeData";

defineProps<{ projects: AimProjectCard[] }>();

const { t } = useI18n();
</script>

<style scoped>
.aim-cards__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-xl);
  margin-top: var(--spacing-2xl);
}
</style>
