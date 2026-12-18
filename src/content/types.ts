export type Dictionary = {
  meta: {
    home: { title: string; description: string };
    contact: { title: string; description: string };
    lost: string;
  };
  nav: { work: string; about: string; contact: string; skip: string; label: string };
  language: string;
  hero: { role: string; lead: string; cv: string };
  about: { statement: string; bio: string };
  work: { title: string };
  contact: {
    invite: string;
    copyLabel: string;
    copyHint: string;
    copied: string;
    selected: string;
    mailApp: string;
  };
  lost: { title: string; text: string; home: string };
};

export type Localized<T> = { en: T; pl: T };

export type Project = {
  slug: string;
  name: string;
  year: string;
  kind: Localized<string>;
  stack: string;
};
