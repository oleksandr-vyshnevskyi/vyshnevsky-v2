import type { Metadata } from "next";
import { localePath, type Locale } from "./i18n";

export const site = {
  url: "https://vyshnevsky.com",
  name: "Oleksandr Vyshnevskyi",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  cv: {
    en: "https://vyshnevsky.com/cv/cv.pdf",
    pl: "https://vyshnevsky.com/cv/cv-pl.pdf",
  },
  profiles: {
    linkedin: { label: "LinkedIn", url: "https://www.linkedin.com/in/oleksandr-vyshnevskyi-dev/" },
    github: { label: "GitHub", url: "https://github.com/oleksandr-vyshnevskyi" },
    upwork: { label: "Upwork", url: "https://www.upwork.com/freelancers/~01569a3bc56c0a5504" },
    fiverr: { label: "Fiverr", url: "https://www.fiverr.com/vyshnevsky" },
  },
};

export const absoluteUrl = (locale: Locale, path = "/") =>
  new URL(localePath(locale, path), site.url).href;

export const languageUrls = (path = "/") => ({
  en: absoluteUrl("en", path),
  pl: absoluteUrl("pl", path),
  "x-default": absoluteUrl("en", path),
});

type PageMeta = { locale: Locale; path: string; title: string; description: string };

export function pageMetadata({ locale, path, title, description }: PageMeta): Metadata {
  const url = absoluteUrl(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: "website",
      siteName: site.name,
      url,
      title,
      description,
      locale: locale === "pl" ? "pl_PL" : "en_US",
      alternateLocale: locale === "pl" ? "en_US" : "pl_PL",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
