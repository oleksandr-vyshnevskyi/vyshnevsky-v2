import type { Project } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { absoluteUrl, site } from "@/lib/site";

export function ProjectData({ project, locale }: { project: Project; locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    headline: `${project.name}, ${project.kind[locale]}`,
    description: project.summary[locale],
    url: absoluteUrl(locale, `/projects/${project.slug}`),
    inLanguage: locale,
    dateCreated: project.year,
    keywords: project.tools ?? project.stack,
    author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name },
    sameAs: [project.site, project.code].filter(Boolean),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
