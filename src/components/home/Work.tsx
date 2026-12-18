import Link from "next/link";
import { Action } from "@/components/Action";
import { Picture } from "@/components/Picture";
import { featuredProjects } from "@/content/projects";
import type { Dictionary } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { mediaUrl } from "@/lib/media";
import styles from "./Work.module.css";

type WorkProps = { locale: Locale; text: Dictionary["work"]; missing: string };

export function Work({ locale, text, missing }: WorkProps) {
  return (
    <section id="work" tabIndex={-1} className={styles.work} data-tone="dark">
      <h2 className={styles.title}>{text.title}</h2>
      <ul className={styles.strip}>
        {featuredProjects.map((project) => (
          <li key={project.slug}>
            <Link href={localePath(locale, `/projects/${project.slug}`)}>
              <span className={styles.frame}>
                <Picture
                  src={mediaUrl(project, project.cover.file)}
                  alt=""
                  width={project.cover.width}
                  height={project.cover.height}
                  sizes="(max-width: 760px) 80vw, 820px"
                  missing={missing}
                />
              </span>
              <b>{project.name}</b>
              <span>{project.featured?.[locale]}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Action className={styles.all} href={localePath(locale, "/projects")}>
        {text.all}
      </Action>
    </section>
  );
}
