/**
 * Static shape of the custom home: every string is an i18n key resolved by
 * the component with `t()`, so the home re-translates with the locale without
 * re-fetching. Content-driven sections (open source, news) query Nuxt Content.
 */

export interface AimHonourRow {
  /** Season label, e.g. "2024" (kept as a string in both locales). */
  season: string;
  event: string;
  result: string;
  source: string;
  url: string;
  latest?: boolean;
}

export const AIM_HONOURS: AimHonourRow[] = [
  {
    season: "2024",
    event: "aim.honours.r1.event",
    result: "aim.honours.r1.result",
    source: "aim.honours.r1.source",
    url: "aim.honours.r1.url",
  },
  {
    season: "2024",
    event: "aim.honours.r2.event",
    result: "aim.honours.r2.result",
    source: "aim.honours.r2.source",
    url: "aim.honours.r2.url",
  },
  {
    season: "2025",
    event: "aim.honours.r3.event",
    result: "aim.honours.r3.result",
    source: "aim.honours.r3.source",
    url: "aim.honours.r3.url",
  },
  {
    season: "2026",
    event: "aim.honours.r4.event",
    result: "aim.honours.r4.result",
    source: "aim.honours.r4.source",
    url: "aim.honours.r4.url",
  },
  {
    season: "2026",
    event: "aim.honours.r5.event",
    result: "aim.honours.r5.result",
    source: "aim.honours.r5.source",
    url: "aim.honours.r5.url",
  },
  {
    season: "2026",
    event: "aim.honours.r6.event",
    result: "aim.honours.r6.result",
    source: "aim.honours.r6.source",
    url: "aim.honours.r6.url",
  },
  {
    season: "2026",
    event: "aim.honours.r7.event",
    result: "aim.honours.r7.result",
    source: "aim.honours.r7.source",
    url: "aim.honours.r7.url",
  },
  // {
  //   season: "2026",
  //   event: "aim.honours.r8.event",
  //   result: "aim.honours.r8.result",
  //   source: "aim.honours.r8.source",
  //   url: "aim.honours.r8.url",
  //   latest: true,
  // },
];

export interface AimGroup {
  /** Member-category key (same label key as the Members page). */
  key: "control" | "navigation" | "algorithm" | "mechanic" | "operations";
  label: string;
  /** The group's name in the other language (the tag block is bilingual). */
  nameAlt: string;
  duty: string;
  output: string;
  stack: string;
  topics: string;
}

export const AIM_GROUPS: AimGroup[] = [
  {
    key: "control",
    label: "members.control",
    nameAlt: "aim.groups.control.nameAlt",
    duty: "aim.groups.control.duty",
    output: "aim.groups.control.output",
    stack: "aim.groups.control.stack",
    topics: "aim.groups.control.topics",
  },
  {
    key: "navigation",
    label: "members.navigation",
    nameAlt: "aim.groups.navigation.nameAlt",
    duty: "aim.groups.navigation.duty",
    output: "aim.groups.navigation.output",
    stack: "aim.groups.navigation.stack",
    topics: "aim.groups.navigation.topics",
  },
  {
    key: "algorithm",
    label: "members.algorithm",
    nameAlt: "aim.groups.algorithm.nameAlt",
    duty: "aim.groups.algorithm.duty",
    output: "aim.groups.algorithm.output",
    stack: "aim.groups.algorithm.stack",
    topics: "aim.groups.algorithm.topics",
  },
  {
    key: "mechanic",
    label: "members.mechanic",
    nameAlt: "aim.groups.mechanic.nameAlt",
    duty: "aim.groups.mechanic.duty",
    output: "aim.groups.mechanic.output",
    stack: "aim.groups.mechanic.stack",
    topics: "aim.groups.mechanic.topics",
  },
  {
    key: "operations",
    label: "members.operations",
    nameAlt: "aim.groups.operations.nameAlt",
    duty: "aim.groups.operations.duty",
    output: "aim.groups.operations.output",
    stack: "aim.groups.operations.stack",
    topics: "aim.groups.operations.topics",
  },
];

export interface AimRobot {
  /** Name in the active locale. */
  name: string;
  /** The other-language name, shown on the mono second line. */
  nameAlt: string;
  desc: string;
}

export const AIM_ROBOTS: AimRobot[] = [
  {
    name: "aim.robots.r1.name",
    nameAlt: "aim.robots.r1.nameAlt",
    desc: "aim.robots.r1.desc",
  },
  {
    name: "aim.robots.r2.name",
    nameAlt: "aim.robots.r2.nameAlt",
    desc: "aim.robots.r2.desc",
  },
  {
    name: "aim.robots.r3.name",
    nameAlt: "aim.robots.r3.nameAlt",
    desc: "aim.robots.r3.desc",
  },
  {
    name: "aim.robots.r4.name",
    nameAlt: "aim.robots.r4.nameAlt",
    desc: "aim.robots.r4.desc",
  },
  {
    name: "aim.robots.r5.name",
    nameAlt: "aim.robots.r5.nameAlt",
    desc: "aim.robots.r5.desc",
  },
  {
    name: "aim.robots.r6.name",
    nameAlt: "aim.robots.r6.nameAlt",
    desc: "aim.robots.r6.desc",
  },
  {
    name: "aim.robots.r7.name",
    nameAlt: "aim.robots.r7.nameAlt",
    desc: "aim.robots.r7.desc",
  },
  {
    name: "aim.robots.r8.name",
    nameAlt: "aim.robots.r8.nameAlt",
    desc: "aim.robots.r8.desc",
  },
];

export interface AimTrainNode {
  label: string;
  desc?: string;
}

export const AIM_TRAINING_NODES: AimTrainNode[] = [
  { label: "aim.training.node1" },
  { label: "aim.training.node2" },
  { label: "aim.training.node3" },
  { label: "aim.training.node4" },
  { label: "aim.training.node5", desc: "aim.training.node5desc" },
];

/** Owning group of a project: one of the 2026–27 groups, or cross-team. */
export type AimOwner =
  "control" | "navigation" | "algorithm" | "mechanic" | "cross-team";

/** Card view of a project document (frontmatter passes through Nuxt Content). */
export interface AimProjectCard {
  title: string;
  description?: string;
  _path?: string;
  repo?: string;
  license?: string;
  tags?: string[];
  credit?: string;
  creditType?: "original" | "fork" | "vendored";
  creditUrl?: string;
  /** Frontmatter `owner:` — rendered as an ownership tag (i18n `aim.oss.owner.*`). */
  owner?: AimOwner;
  /** Frontmatter `maintainers:` — names shown on the "Maintained by" line. */
  maintainers?: string[];
  [key: string]: unknown;
}

/**
 * The controller cluster on the home page: the public controller work, grouped
 * as on the Controller stack project page. Every string is an i18n key; `repo`
 * is a canonical repository (the card shows its name and a GitHub link).
 */
export interface AimControllerCard {
  title: string;
  desc: string;
  maintainers: string;
  owner: AimOwner;
  /** Path of the project page on this site. */
  to: string;
  repo: string;
  license?: string;
}

export const AIM_CONTROLLERS: AimControllerCard[] = [
  {
    title: "aim.controllers.c1.title",
    desc: "aim.controllers.c1.desc",
    maintainers: "aim.controllers.c1.maintainers",
    owner: "control",
    to: "/projects/ethercat-foundation",
    repo: "https://github.com/AIMEtherCAT/EcatV2_Master",
    license: "LGPL-2.1",
  },
  {
    title: "aim.controllers.c2.title",
    desc: "aim.controllers.c2.desc",
    maintainers: "aim.controllers.c2.maintainers",
    owner: "control",
    to: "/projects/universal-controller",
    repo: "https://github.com/unnc-aim/universal_controller",
  },
  {
    title: "aim.controllers.c3.title",
    desc: "aim.controllers.c3.desc",
    maintainers: "aim.controllers.c3.maintainers",
    owner: "cross-team",
    to: "/projects/26rc-volleyball-ws",
    repo: "https://github.com/unnc-aim/26RC_Volleyball_ws",
  },
  {
    title: "aim.controllers.c4.title",
    desc: "aim.controllers.c4.desc",
    maintainers: "aim.controllers.c4.maintainers",
    owner: "control",
    to: "/projects/robocon-2026-controllers",
    repo: "https://github.com/unnc-aim/26RC_R1_controller",
  },
  {
    title: "aim.controllers.c5.title",
    desc: "aim.controllers.c5.desc",
    maintainers: "aim.controllers.c5.maintainers",
    owner: "navigation",
    to: "/projects/sentry-decision-layer",
    repo: "https://github.com/unnc-aim/27UL_Sentry_behavior",
  },
  {
    title: "aim.controllers.c6.title",
    desc: "aim.controllers.c6.desc",
    maintainers: "aim.controllers.c6.maintainers",
    owner: "control",
    to: "/projects/control-track-2026-27",
    repo: "https://github.com/unnc-aim/aim-2627-control-final-assessment",
  },
];
