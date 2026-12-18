export const locales = ["en", "pl"] as const;

export type Locale = (typeof locales)[number];

export const isLocale = (value: string): value is Locale =>
  locales.some((locale) => locale === value);

export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "pl" : "en");

export const localePath = (locale: Locale, path = "/") => {
  if (locale === "en") return path;
  return path === "/" ? "/pl" : `/pl${path}`;
};

export const stripLocale = (pathname: string) =>
  pathname.replace(/^\/(en|pl)(?=\/|$)/, "") || "/";
