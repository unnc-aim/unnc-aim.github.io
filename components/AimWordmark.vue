<template>
  <span
    class="aim-wordmark"
    :data-surface="surface"
    :style="{ width: `${width}px` }"
  >
    <!--
      Two wordmarks, one visible: the variant is chosen by CSS keyed on
      html[data-color-mode] + data-surface (styles/_theme.css), so the right
      file shows from the first paint with no JS and no hydration risk.
      Never recoloured, filtered or cropped; 2.27 : 1 ratio on both <img>.
    -->
    <img
      class="aim-wordmark__img--light"
      :src="withBase('images/aim-logo-white-800.png')"
      :width="width"
      :height="height"
      :alt="altText"
      loading="eager"
      decoding="async"
    />
    <img
      class="aim-wordmark__img--dark"
      :src="withBase('images/aim-logo-dark-800.png')"
      :width="width"
      :height="height"
      :alt="altText"
      loading="lazy"
      decoding="async"
    />
  </span>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  /** Rendered width in px (height follows the 2.27 : 1 wordmark ratio). */
  width?: number;
  alt?: string;
  /** When true both images get an empty alt (the text next to them names the team). */
  decorative?: boolean;
  /** `brand` on the hero/footer (ink in light mode, white in dark); `page` on paper. */
  surface?: "page" | "brand";
}

const props = withDefaults(defineProps<Props>(), {
  width: 160,
  alt: "",
  decorative: false,
  surface: "page",
});

const { t } = useI18n();
const { withBase } = useAimBase();

const altText = computed(() =>
  props.decorative ? "" : props.alt || t("nav.universityAlt"),
);
const height = computed(() => Math.round(props.width / 2.27));
</script>
