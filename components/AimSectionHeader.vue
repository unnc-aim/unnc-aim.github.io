<template>
  <header class="aim-sec__head" :class="`aim-sec__head--${align}`">
    <div class="aim-reveal aim-sec__head-main">
      <p v-if="overline" class="aim-tag">{{ overline }}</p>
      <h2 class="aim-h2">{{ title }}</h2>
      <p v-if="intro" class="aim-lead aim-sec__intro">{{ intro }}</p>
    </div>
    <div v-if="align === 'split'" class="aim-sec__aside">
      <slot name="aside" />
    </div>
    <span v-if="index" class="aim-sec__index" aria-hidden="true">{{
      index
    }}</span>
  </header>
</template>

<script setup lang="ts">
interface Props {
  overline?: string;
  title: string;
  intro?: string;
  /** Section index, e.g. "02 / 08" (decorative). */
  index?: string;
  /** `split` places the `aside` slot in a second column (desktop). */
  align?: "left" | "split";
}

withDefaults(defineProps<Props>(), {
  overline: "",
  intro: "",
  index: "",
  align: "left",
});
</script>

<style scoped>
/* Not positioned on purpose: the absolutely-placed `.aim-sec__index` must
   resolve against the section (its `.aim-sec` is position: relative). */
.aim-sec__head {
  margin-bottom: var(--spacing-2xl);
}

.aim-sec__head-main {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-md);
}

.aim-sec__intro {
  color: var(--color-text-muted);
}

.aim-sec__head--split {
  display: grid;
  gap: var(--spacing-2xl);
}

@media (min-width: 1024px) {
  .aim-sec__head--split {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    align-items: center;
  }

  .aim-sec__head--split .aim-sec__intro {
    max-width: 46ch;
  }
}
</style>
