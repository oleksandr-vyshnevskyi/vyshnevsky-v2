import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { locales } from "@/lib/i18n";
import { absoluteUrl, languageUrls } from "@/lib/site";

const paths = [
  "/",
  "/projects",
  ...projects.map((project) => `/projects/${project.slug}`),
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      alternates: { languages: languageUrls(path) },
    })),
  );
}
