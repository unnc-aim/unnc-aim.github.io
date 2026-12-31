<template>
  <section id="join" class="aim-sec aim-join aim-reveal aim-reveal--bare">
    <div class="container aim-join__grid">
      <div class="aim-reveal aim-join__word">
        <span
          class="aim-mega aim-mega--sec aim-mega--outline"
          aria-hidden="true"
          >{{ t("aim.join.word") }}</span
        >
      </div>
      <div class="aim-reveal aim-join__body" style="--i: 1">
        <h2 class="aim-h2">{{ t("aim.join.title") }}</h2>
        <p class="aim-lead">{{ t("aim.join.text") }}</p>
        <div class="aim-join__actions">
          <NuxtLink
            to="/positions/join-aim-robotics"
            class="aim-btn aim-btn--solid"
            >{{ t("aim.join.cta") }}</NuxtLink
          >
          <a href="mailto:admin@uonaim.tech" class="aim-join__link">{{
            t("aim.join.email")
          }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n();
</script>

<style scoped>
.aim-join {
  padding-block: var(--spacing-4xl);
}

.aim-join__grid {
  position: relative;
  display: grid;
  gap: var(--spacing-2xl);
  align-items: end;
}

.aim-join__word {
  line-height: 0.85;
}

.aim-join__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-lg);
}

.aim-join__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-xs);
}

.aim-join__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--touch-target-size);
  font: 600 0.8125rem/1 var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-primary);
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 4px;
}

.aim-join__link:hover {
  text-decoration-style: solid;
}

@media (min-width: 1024px) {
  .aim-join__grid {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  }
}
</style>
