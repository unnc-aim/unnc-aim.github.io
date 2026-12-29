<template>
  <section id="honours" class="aim-sec aim-reveal aim-reveal--bare">
    <div class="container">
      <AimSectionHeader
        :overline="t('aim.honours.overline')"
        :title="t('aim.honours.title')"
        :intro="t('aim.honours.intro')"
        index="02 / 09"
      />

      <div class="aim-reveal aim-honours__table">
        <table class="aim-table">
          <caption class="sr-only">
            {{
              t("aim.honours.title")
            }}
          </caption>
          <thead>
            <tr>
              <th scope="col">{{ t("aim.honours.season") }}</th>
              <th scope="col">{{ t("aim.honours.event") }}</th>
              <th scope="col">{{ t("aim.honours.result") }}</th>
              <th scope="col">{{ t("aim.honours.source") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in rows"
              :key="row.event"
              :class="{ 'tr--latest': row.latest }"
            >
              <td
                class="aim-table__season"
                :data-label="t('aim.honours.season')"
              >
                {{ row.season }}
              </td>
              <td :data-label="t('aim.honours.event')">{{ t(row.event) }}</td>
              <td
                class="aim-table__result"
                :data-label="t('aim.honours.result')"
              >
                {{ t(row.result) }}
              </td>
              <td
                class="aim-table__source"
                :data-label="t('aim.honours.source')"
              >
                <!-- &nbsp; keeps the arrow glued to the last word when the link wraps -->
                <a :href="t(row.url)" target="_blank" rel="noopener"
                  >{{ t(row.source) }}&nbsp;<span aria-hidden="true">↗</span></a
                >
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="aim-reveal aim-honours__foot">
        <p class="aim-note">
          <a
            :href="t('aim.honours.footnoteUrl')"
            target="_blank"
            rel="noopener"
            >{{ t("aim.honours.footnote") }}</a
          >
        </p>
        <NuxtLink to="/news" class="aim-btn aim-btn--outline">{{
          t("aim.honours.cta")
        }}</NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AimHonourRow } from "~/composables/useAimHomeData";

defineProps<{ rows: AimHonourRow[] }>();

const { t } = useI18n();
</script>

<style scoped>
.aim-honours__table {
  overflow-x: auto;
}

.aim-honours__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-lg);
  margin-top: var(--spacing-2xl);
}
</style>
