import type { Metadata } from "next";
import { ProjectIndex, type IndexRow } from "@/components/projects/ProjectIndex";
import { getDictionary } from "@/content";
import { projects } from "@/content/projects";
import { stackTags } from "@/lib/filters";
import { localePath, type Locale } from "@/lib/i18n";
import { mediaUrl, shortStack, sizedUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/site";
import styles from "./projects.module.css";

export const projectsMetadata = (locale: Locale): Metadata =>
  pageMetadata({ locale, path: "/projects", ...getDictionary(locale).meta.projects });

const newestFirst = [...projects].sort((a, b) => Number(b.year) - Number(a.year));

export function ProjectsView({ locale: lang }: { locale: Locale }) {
  const text = getDictionary(lang);
  const rows: IndexRow[] = newestFirst.map((project) => {
    const cover = mediaUrl(project, project.cover.file);
    return {
      slug: project.slug,
      href: localePath(lang, `/projects/${project.slug}`),
      name: project.name,
      kind: project.kind[lang],
      stack: shortStack(project.stack),
      year: project.year,
      preview: sizedUrl(cover, 1080),
      cover: { src: cover, width: project.cover.width, height: project.cover.height },
      tags: stackTags(project.stack),
      group: project.group,
    };
  });

  return (
    <section className={styles.page}>
      <h1>{text.projects.title}</h1>
      <ProjectIndex rows={rows} text={text.projects} locale={lang} />
    </section>
  );
}
