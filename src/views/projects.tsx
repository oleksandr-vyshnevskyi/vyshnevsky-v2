import type { Metadata } from "next";
import Link from "next/link";
import { Picture } from "@/components/Picture";
import { getDictionary } from "@/content";
import { projects } from "@/content/projects";
import { localePath, type Locale } from "@/lib/i18n";
import { mediaUrl, shortStack, sizedUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/site";
import styles from "./projects.module.css";

export const projectsMetadata = (locale: Locale): Metadata =>
  pageMetadata({ locale, path: "/projects", ...getDictionary(locale).meta.projects });

const newestFirst = [...projects].sort((a, b) => Number(b.year) - Number(a.year));

export function ProjectsView({ locale: lang }: { locale: Locale }) {
  const text = getDictionary(lang);

  return (
    <section className={styles.page}>
      <h1>{text.projects.title}</h1>
      <ul className={styles.index}>
        {newestFirst.map((project) => (
          <li
            key={project.slug}
            data-string="row"
            data-preview={sizedUrl(mediaUrl(project, project.cover.file), 1080)}
          >
            <Link href={localePath(lang, `/projects/${project.slug}`)} data-transition="portal">
              <b>{project.name}</b>
              <span>{project.kind[lang]}</span>
              <span>{shortStack(project.stack)}</span>
              <span>{project.year}</span>
              <span className={styles.thumb}>
                <Picture
                  src={mediaUrl(project, project.cover.file)}
                  alt=""
                  width={project.cover.width}
                  height={project.cover.height}
                  sizes="112px"
                  missing=""
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
