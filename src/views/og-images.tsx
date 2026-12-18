import { getDictionary } from "@/content";
import { findProject, projects } from "@/content/projects";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { renderCard } from "./og";

export const siteCard = (locale: Locale) => {
  const text = getDictionary(locale);
  return renderCard({
    title: site.name,
    line: `${text.hero.role} ${text.hero.lead}`,
    note: text.og.open,
  });
};

export const siteCardAlt = (locale: Locale) =>
  `${site.name}, ${getDictionary(locale).hero.role.replace(".", "")}`;

export const projectCardParams = () => projects.map((project) => ({ slug: project.slug }));

export const projectCard = (locale: Locale, slug: string) => {
  const project = findProject(slug) ?? projects[0];
  return renderCard({
    title: project.name,
    line: project.featured?.[locale] ?? project.summary[locale],
    note: `${project.kind[locale]}, ${project.year}`,
  });
};
