<template>
  <section id="join" class="aim-sec aim-join aim-reveal aim-reveal--bare">
    <div class="aim-join__mark" aria-hidden="true" />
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
          <a href="mailto:admin@uonaim.tech" class="aim-btn aim-btn--outline">{{
            t("aim.join.email")
          }}</a>
          <a
            href="https://github.com/unnc-aim"
            target="_blank"
            rel="noopener"
            class="aim-btn aim-btn--outline"
          >
            <AimIconGithub :size="16" />
            {{ t("aim.join.github") }}
          </a>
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

/* Faint triangle watermark, bottom-right (the stripe colour on paper). */
.aim-join__mark {
  position: absolute;
  right: -6vw;
  bottom: -10vw;
  width: clamp(220px, 34vw, 520px);
  aspect-ratio: 1;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  background: var(--aim-stripe);
  pointer-events: none;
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
  gap: var(--spacing-sm);
  margin-top: var(--spacing-xs);
}

@media (min-width: 1024px) {
  .aim-join__grid {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  }
}
</style>
