import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Picture } from "@/components/Picture";
import { getDictionary } from "@/content";
import { projects } from "@/content/projects";
import { isLocale, localePath } from "@/lib/i18n";
import { mediaUrl, shortStack } from "@/lib/media";
import { pageMetadata } from "@/lib/site";
import styles from "./projects.module.css";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ locale: lang, path: "/projects", ...getDictionary(lang).meta.projects });
}

const newestFirst = [...projects].sort((a, b) => Number(b.year) - Number(a.year));

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = getDictionary(lang);

  return (
    <section className={styles.page}>
      <h1>{text.projects.title}</h1>
      <ul className={styles.index}>
        {newestFirst.map((project) => (
          <li key={project.slug} data-string="row">
            <Link href={localePath(lang, `/projects/${project.slug}`)}>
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
