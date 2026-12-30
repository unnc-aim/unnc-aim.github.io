<template>
  <!--
    Override of the layer footer: same class names and quick-links logic, plus
    the badge, the affiliation, GitHub and a "Sources & credits" block the
    layer has no slot for. Monochrome; a brand surface (ink in light mode,
    white in dark mode) driven entirely by tokens.
  -->
  <footer class="footer">
    <div class="container footer__inner">
      <!-- Brand -->
      <div class="footer__brand">
        <AimBadge :size="56" decorative />
        <span class="footer__logo-text">{{ t("footer.brand") }}</span>
        <span class="footer__logo-sub">{{ t("footer.university") }}</span>
        <p class="footer__tagline">{{ t("footer.tagline") }}</p>
      </div>

      <!-- Quick links (navigation minus home) -->
      <div class="footer__links">
        <h2 class="footer__heading">{{ t("footer.quickLinks") }}</h2>
        <nav class="footer__nav">
          <NuxtLink
            v-for="item in quickLinks"
            :key="item.to"
            :to="item.to"
            class="footer__link"
          >
            {{ t(item.labelKey) }}
          </NuxtLink>
        </nav>
      </div>

      <!-- Contact -->
      <div class="footer__contact">
        <h2 class="footer__heading">{{ t("footer.contact") }}</h2>
        <address class="footer__address">
          <p>{{ t("footer.affiliation") }}</p>
          <p v-if="contactEmail">
            <a :href="`mailto:${contactEmail}`" class="footer__email">{{
              contactEmail
            }}</a>
          </p>
          <p v-if="externalUrl">
            <a
              :href="externalUrl"
              target="_blank"
              rel="noopener"
              class="footer__link"
            >
              {{ t("footer.githubLink") }}<span aria-hidden="true"> ↗</span>
            </a>
          </p>
        </address>
      </div>
    </div>

    <!-- Sources & credits: plain-text summary + hard-coded link list (never HTML in i18n) -->
    <div class="container footer__sources">
      <h2 class="footer__heading">{{ t("footer.sources") }}</h2>
      <p class="footer__small">{{ t("footer.sourcesText") }}</p>
      <ul class="footer__credits">
        <li v-for="link in creditLinks" :key="link.href">
          <a :href="link.href" target="_blank" rel="noopener">{{
            link.label
          }}</a>
        </li>
      </ul>
    </div>

    <!-- Bottom bar -->
    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <div class="footer__legal">
          <p class="footer__copyright">
            &copy; {{ currentYear }} {{ t("footer.copyright") }}
          </p>
          <p class="footer__disclaimer">{{ t("footer.disclaimer") }}</p>
        </div>
        <a
          v-if="externalUrl"
          :href="externalUrl"
          target="_blank"
          rel="noopener"
          class="footer__external-link"
        >
          {{ t("footer.githubLink") }}
          <LinkOut
            class="icon-inline"
            theme="outline"
            :size="12"
            fill="currentColor"
            :stroke-width="2"
          />
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from "vue";
import LinkOut from "@icon-park/vue-next/es/icons/LinkOut";

const { t } = useI18n();
const appConfig = useAppConfig();
const currentYear = new Date().getFullYear();

const contactEmail = computed(() => appConfig.markuxt?.contact?.email || "");
const externalUrl = computed(
  () => appConfig.markuxt?.contact?.externalUrl || "",
);

// Quick links from navigation config (exclude home)
const quickLinks = computed(() =>
  (appConfig.markuxt?.navigation || []).filter((item) => item.to !== "/"),
);

const ROBOMASTER =
  "https://www.robomaster.com/zh-CN/resource/pages/announcement";
const creditLinks = computed(() => [
  ...["1830", "1842", "1913", "1961"].map((n) => ({
    href: `${ROBOMASTER}/${n}`,
    label: t("footer.srcRobomaster", { n }),
  })),
  { href: t("aim.honours.r5.url"), label: t("footer.srcRobocon") },
  { href: t("aim.honours.r1.url"), label: t("aim.honours.r1.source") },
  {
    href: "https://github.com/BehaviorTree/BehaviorTree.CPP",
    label: "BehaviorTree.CPP",
  },
  {
    href: "https://github.com/TongjiSuperPower/sp_vision_25",
    label: "sp_vision_25",
  },
  {
    href: "https://github.com/SMBU-PolarBear-Robotics-Team/pb_nav2_plugins",
    label: "pb_nav2_plugins",
  },
  {
    href: "https://github.com/SMBU-PolarBear-Robotics-Team/pb2025_sentry_nav",
    label: "pb2025_sentry_nav",
  },
  { href: "https://github.com/scutrobotlab/rm-search", label: "rm-search" },
  {
    href: "https://github.com/CompPsyUnion/cpu-style-marp-template",
    label: "cpu-style-marp-template",
  },
  { href: "https://github.com/hku-mars/Point-LIO", label: "Point-LIO" },
  { href: "https://github.com/markuxt/markuxt", label: t("footer.builtWith") },
]);
</script>

<style scoped>
.footer {
  background: var(--surface-brand);
  color: var(--color-on-brand);
  padding-top: var(--spacing-3xl);
}

.footer__inner {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: var(--spacing-2xl);
  padding-bottom: var(--spacing-2xl);
}

/* Brand */
.footer__brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-xs);
}

.footer__logo-text {
  margin-top: var(--spacing-md);
  font-family: var(--font-display);
  font-size: 1.5rem;
  line-height: 1.2;
}

.footer__logo-sub {
  font-size: 0.875rem;
  color: var(--color-on-brand-muted);
}

.footer__tagline {
  max-width: 360px;
  margin: var(--spacing-sm) 0 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-on-brand-muted);
}

/* Headings: mono overlines over a dashed rule */
.footer__heading {
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-sm);
  border-bottom: 1px dashed var(--footer-border);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-on-brand);
}

.footer__nav {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.footer__link {
  font-size: 0.9375rem;
  color: var(--footer-link);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer__link:hover {
  color: var(--color-on-brand);
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 3px;
}

/* Contact */
.footer__address {
  font-style: normal;
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--footer-link);
}

.footer__address p {
  margin-bottom: var(--spacing-xs);
}

.footer__email {
  color: var(--color-on-brand);
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 3px;
}

/* Sources & credits */
.footer__sources {
  padding-top: var(--spacing-lg);
  border-top: 1px dashed var(--footer-border);
  font-size: 0.8125rem;
  line-height: 1.7;
  color: var(--footer-link);
}

.footer__sources .footer__heading {
  border-bottom: 0;
  padding-bottom: 0;
  margin-bottom: var(--spacing-xs);
}

.footer__small {
  max-width: 100ch;
  margin-bottom: var(--spacing-md);
}

.footer__credits {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs) var(--spacing-md);
  margin: 0;
  padding: 0;
}

.footer__credits li {
  position: static;
  margin: 0;
  padding: 0;
}

.footer__credits li::before {
  content: none !important;
}

.footer__credits a {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-on-brand);
  text-decoration: underline;
  text-decoration-style: dashed;
  text-underline-offset: 3px;
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast);
}

.footer__credits a:hover {
  background: var(--color-on-brand);
  color: var(--surface-brand);
  text-decoration: none;
}

/* Bottom bar */
.footer__bottom {
  margin-top: var(--spacing-2xl);
  padding-block: var(--spacing-lg);
  border-top: 1px solid var(--footer-border);
}

.footer__bottom-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--spacing-sm) var(--spacing-lg);
}

/* Copyright + disclaimer travel together; the GitHub link sits opposite. */
.footer__legal {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.footer__copyright,
.footer__disclaimer {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  line-height: 1.6;
  color: var(--footer-link-muted);
}

.footer__external-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--footer-link-muted);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer__external-link:hover {
  color: var(--color-on-brand);
}

@media (max-width: 768px) {
  .footer {
    padding-top: var(--spacing-2xl);
  }

  .footer__inner {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }

  .footer__bottom-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
