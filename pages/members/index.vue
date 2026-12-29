<template>
  <!--
    Override of the layer's /members page: same markup, minus the redirect
    middleware — with six categories, landing on "Faculty" after clicking
    "Members" is confusing, so /members lists everyone.
  -->
  <div class="members-page">
    <div class="section">
      <div class="container">
        <SectionTitle
          :overline="t('home.ourTeam')"
          :title="t('members.section')"
          :description="t('home.teamDescription')"
        />
        <MembersListing active-category="all" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();

// Reactive (like the home page and the layer's category page): a plain string
// is resolved once in the default locale, so the zh-CN tab title stayed
// "People - AIM Robotics" after a language switch.
useHead(() => ({
  title: t("members.pageTitle"),
  meta: [{ name: "description", content: t("members.pageDescription") }],
}));
</script>
