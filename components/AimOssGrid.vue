<template>
  <section
    id="opensource"
    class="aim-sec aim-sec--stripe aim-reveal aim-reveal--bare"
  >
    <div class="container">
      <AimSectionHeader
        :title="t('aim.oss.title')"
        :intro="t('aim.oss.intro')"
      />

      <div v-if="projects.length" class="aim-list">
        <AimRepoCard
          v-for="(project, i) in projects"
          :key="project._path"
          :project="project"
          class="aim-reveal aim-hover"
          :style="{ '--i': i % 6 }"
        />
      </div>

      <div class="aim-reveal aim-list__foot">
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
.aim-list__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-xl);
  margin-top: var(--spacing-2xl);
}
</style>
