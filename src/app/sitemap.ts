import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { absoluteUrl, languageUrls } from "@/lib/site";

const paths = ["/", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      alternates: { languages: languageUrls(path) },
    })),
  );
}
