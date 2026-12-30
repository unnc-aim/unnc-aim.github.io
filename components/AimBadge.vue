<template>
  <span
    class="aim-badge"
    :style="{ width: `${size}px`, padding: `${plate}px` }"
  >
    <!--
      The official square badge (black, white wordmark), never recoloured or
      cropped. It sits on a white plate so the black square stays visible on
      the ink surfaces (header bar; hero and footer in light mode); on white
      surfaces the plate is invisible. One file, no colour-mode switching.
    -->
    <img
      class="aim-badge__img"
      :src="withBase('images/aim-logo.svg')"
      :width="size"
      :height="size"
      :alt="altText"
      loading="eager"
      decoding="async"
    />
  </span>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  /** Rendered width of the badge itself in px (square); the plate adds 10 %. */
  size?: number;
  alt?: string;
  /** When true the image gets an empty alt (the text next to it names the team). */
  decorative?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: 64,
  alt: "",
  decorative: false,
});

const { t } = useI18n();
const { withBase } = useAimBase();

const altText = computed(() =>
  props.decorative ? "" : props.alt || t("nav.universityAlt"),
);
const plate = computed(() => Math.round(props.size * 0.1));
</script>
