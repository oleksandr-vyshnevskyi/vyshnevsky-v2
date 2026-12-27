import type { ReviewId } from "./reviews";

export type Localized<T> = { en: T; pl: T };

export type Dictionary = {
  meta: {
    home: { title: string; description: string };
    projects: { title: string; description: string };
    contact: { title: string; description: string };
    project: string;
    lost: string;
  };
  nav: { work: string; about: string; contact: string; skip: string; label: string };
  language: string;
  hero: { role: string; lead: string; cv: string };
  about: { statement: string; bio: string };
  work: { title: string; all: string; open: string; list: string; ribbon: string };
  experience: {
    title: string;
    jobs: { company: string; role: string; years: string; text: string; stack: string }[];
  };
  tools: { title: string; kit: { label: string; value: string }[] };
  reviews: { title: string; previous: string; next: string; stars: string };
  closing: { label: string; title: [string, string, string]; touch: string; up: string };
  project: {
    role: string;
    stack: string;
    year: string;
    site: string;
    code: string;
    inside: string;
    next: string;
    screen: string;
    screens: string;
    zoom: string;
    imageMissing: string;
  };
  projects: {
    title: string;
    filters: string;
    remove: string;
    stack: string;
    type: string;
    all: string;
    reset: string;
    stacks: Record<"react" | "motion" | "wordpress" | "html", string>;
    groups: Record<ProjectGroup, string>;
    whole: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
    part: string;
  };
  contact: {
    invite: string;
    copyLabel: string;
    copyHint: string;
    copied: string;
    selected: string;
    mailApp: string;
    close: string;
  };
  lost: { title: string; text: string; home: string; projects: string };
  og: { open: string };
};

export type Media = { file: string; width: number; height: number };

export type Shot = Media & { alt: Localized<string> };

export type Chapter = {
  title: Localized<string>;
  text: Localized<string>;
  shots: Shot[];
  tabs?: Localized<string[]>;
  crop?: string;
};

export type Story = {
  type: "story";
  chapters: Chapter[];
  factsTitle: Localized<string>;
  facts: { label: Localized<string>; text: Localized<string> }[];
};

export type Brief = {
  type: "brief";
  points: Localized<string>[];
  shots: Media[];
};

export type SceneText = {
  title: string;
  text: string;
  month: string;
  book: string;
  again: string;
  taken: string;
  stay: string;
  from: string;
  to: string;
  overlap: string;
  apart: string;
  wait: string;
  bothBooked: string;
  won: string[];
};

export type ProjectGroup = "product" | "client" | "concept";

export type Project = {
  slug: string;
  name: string;
  year: string;
  group: ProjectGroup;
  kind: Localized<string>;
  summary: Localized<string>;
  role: Localized<string>;
  stack: string;
  tools?: string;
  featured?: Localized<string>;
  site?: string;
  code?: string;
  cover: Media;
  video?: string;
  review?: ReviewId;
  note?: Localized<string>;
  content: Story | Brief;
  scene?: Localized<SceneText>;
};

export type Review = {
  id: string;
  text: string;
  author: string;
  role?: Localized<string>;
  source: Localized<string>;
  stars?: number;
};
