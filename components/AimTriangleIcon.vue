<template>
  <!--
    Robot family glyphs — eight monochrome triangle motifs drawn inline so
    they inherit `currentColor` (the tile inverts on hover) and scale crisply.
    One facet per glyph is filled with --aim-gray and flips on tile hover.
  -->
  <svg
    class="aim-tri"
    :width="size"
    :height="size"
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    stroke-width="4"
    stroke-linejoin="miter"
    aria-hidden="true"
    focusable="false"
  >
    <!-- 1 · Sentry: a tall triangle over a dashed base, a dot at the apex -->
    <g v-if="variant === 1">
      <polygon class="aim-tri__facet" points="50,22 66,76 34,76" />
      <polygon points="50,14 82,78 18,78" />
      <line
        x1="8"
        y1="90"
        x2="92"
        y2="90"
        stroke-dasharray="6 6"
        stroke-width="2"
      />
      <circle cx="50" cy="6" r="4" fill="currentColor" stroke="none" />
    </g>

    <!-- 2 · Infantry: two mirrored triangles over a base line -->
    <g v-else-if="variant === 2">
      <polygon class="aim-tri__facet" points="42,34 42,70 20,52" />
      <polygon points="46,30 46,74 14,52" />
      <polygon points="54,30 54,74 86,52" />
      <line
        x1="8"
        y1="88"
        x2="92"
        y2="88"
        stroke-dasharray="6 6"
        stroke-width="2"
      />
    </g>

    <!-- 3 · Hero: one large triangle with a thick base bar -->
    <g v-else-if="variant === 3">
      <polygon class="aim-tri__facet" points="50,30 70,70 30,70" />
      <polygon points="50,10 90,74 10,74" />
      <rect
        x="10"
        y="82"
        width="80"
        height="8"
        fill="currentColor"
        stroke="none"
      />
    </g>

    <!-- 4 · Engineer: a triangle with an arm reaching out -->
    <g v-else-if="variant === 4">
      <polygon class="aim-tri__facet" points="50,32 66,78 34,78" />
      <polygon points="50,20 82,84 18,84" />
      <polyline points="50,20 66,6 90,18 84,32" stroke-linecap="square" />
    </g>

    <!-- 5 · Radar: an apex with two dashed arcs -->
    <g v-else-if="variant === 5">
      <polygon class="aim-tri__facet" points="50,34 68,80 32,80" />
      <polygon points="50,14 84,86 16,86" />
      <path
        d="M28,36 a30,30 0 0 1 44,0"
        stroke-dasharray="5 5"
        stroke-width="2.5"
      />
      <path
        d="M16,24 a46,46 0 0 1 68,0"
        stroke-dasharray="5 5"
        stroke-width="2.5"
      />
    </g>

    <!-- 6 · Stewart platform: six small triangles on a hexagonal lattice -->
    <g v-else-if="variant === 6">
      <polygon points="88,52 70,42 70,62" />
      <polygon points="69,85 51,74 69,64" />
      <polygon points="31,85 49,74 31,64" />
      <polygon points="12,52 30,42 30,62" />
      <polygon points="31,19 49,30 31,40" />
      <polygon class="aim-tri__facet" points="69,19 51,30 69,40" />
      <circle cx="50" cy="52" r="9" stroke-dasharray="3 3" stroke-width="2" />
    </g>

    <!-- 7 · Volleyball: a triangle and an outlined circle -->
    <g v-else-if="variant === 7">
      <polygon class="aim-tri__facet" points="44,34 60,80 28,80" />
      <polygon points="44,16 78,86 10,86" />
      <circle cx="74" cy="24" r="13" />
    </g>

    <!-- 8 · Mastiff: a bar on four small leg triangles -->
    <g v-else>
      <rect
        x="12"
        y="38"
        width="76"
        height="10"
        fill="currentColor"
        stroke="none"
      />
      <polygon class="aim-tri__facet" points="20,52 32,52 26,70" />
      <polygon points="20,52 32,52 26,70" />
      <polygon points="36,52 48,52 42,78" />
      <polygon points="56,52 68,52 62,78" />
      <polygon points="72,52 84,52 78,70" />
    </g>
  </svg>
</template>

<script setup lang="ts">
interface Props {
  variant: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  size?: number;
}

withDefaults(defineProps<Props>(), { size: 96 });
</script>

<style scoped>
.aim-tri {
  display: block;
  flex-shrink: 0;
}

.aim-tri__facet {
  fill: var(--aim-gray);
  stroke: none;
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.3s var(--ease-in-out);
}
</style>
