import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Action } from "@/components/Action";
import { BookingClash } from "@/components/BookingClash";
import { ChapterShots } from "@/components/ChapterShots";
import { Picture } from "@/components/Picture";
import { ProjectData } from "@/components/ProjectData";
import { ProjectVideo } from "@/components/ProjectVideo";
import { ShotFrame } from "@/components/ShotFrame";
import { getDictionary } from "@/content";
import { findProject, nextProject, projects } from "@/content/projects";
import { findReview } from "@/content/reviews";
import type { Project } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { mediaUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/site";
import styles from "./project.module.css";

export const projectParams = () => projects.map((project) => ({ slug: project.slug }));

function load(slug: string) {
  const project = findProject(slug);
  if (!project) notFound();
  return project;
}

export function projectMetadata(locale: Locale, slug: string): Metadata {
  const project = load(slug);
  const text = getDictionary(locale);
  return pageMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: `${project.name}, ${project.kind[locale]} | ${text.meta.project}`,
    description: project.summary[locale],
  });
}

function Cover({ project, locale }: { project: Project; locale: Locale }) {
  const { cover } = project;
  const poster = mediaUrl(project, cover.file);
  if (project.video) {
    return (
      <ProjectVideo
        className={styles.cover}
        src={mediaUrl(project, project.video)}
        poster={poster}
        label={project.name}
        width={cover.width}
        height={cover.height}
      />
    );
  }
  return (
    <Picture
      className={styles.cover}
      src={poster}
      alt={project.name}
      width={cover.width}
      height={cover.height}
      sizes="100vw"
      loading="eager"
      missing={getDictionary(locale).project.imageMissing}
    />
  );
}

export function ProjectView({ locale, slug }: { locale: Locale; slug: string }) {
  const project = load(slug);
  const text = getDictionary(locale).project;
  const { content } = project;
  const review = project.review && findReview(project.review);
  const next = nextProject(project.slug);

  return (
    <article className={styles.page}>
      <ProjectData project={project} locale={locale} />
      <h1>{project.name}</h1>

      <div className={styles.intro}>
        <div>
          <p className={styles.summary}>{project.summary[locale]}</p>
          <div className={styles.links}>
            {project.site && (
              <Action look="button" href={project.site}>
                {text.site}
              </Action>
            )}
            {project.code && <Action href={project.code}>{text.code}</Action>}
          </div>
          {project.note && <p className={styles.note}>{project.note[locale]}</p>}
        </div>
        <dl>
          <dt>{text.role}</dt>
          <dd>{project.role[locale]}</dd>
          <dt>{text.stack}</dt>
          <dd>{project.tools ?? project.stack}</dd>
          <dt>{text.year}</dt>
          <dd>{project.year}</dd>
        </dl>
      </div>

      <Cover project={project} locale={locale} />

      {project.scene && <BookingClash text={project.scene[locale]} />}

      {content.type === "story" ? (
        <>
          <ul className={styles.chapters}>
            {content.chapters.map((chapter) => (
              <ChapterShots
                key={chapter.title.en}
                title={chapter.title[locale]}
                text={chapter.text[locale]}
                tabs={chapter.tabs?.[locale]}
                tabsLabel={text.screens}
                zoomLabel={text.zoom}
                crop={chapter.crop}
                missing={text.imageMissing}
                shots={chapter.shots.map((shot) => ({
                  src: mediaUrl(project, shot.file),
                  alt: shot.alt[locale],
                  width: shot.width,
                  height: shot.height,
                }))}
              />
            ))}
          </ul>
          <section className={styles.facts}>
            <h2>{content.factsTitle[locale]}</h2>
            <ul>
              {content.facts.map((fact) => (
                <li key={fact.label.en} data-string="row">
                  <b>{fact.label[locale]}</b>
                  <span>{fact.text[locale]}</span>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <>
          <section className={styles.facts}>
            <h2>{text.inside}</h2>
            <ul>
              {content.points.map((point) => (
                <li key={point.en} data-string="row">
                  {point[locale]}
                </li>
              ))}
            </ul>
          </section>
          <div className={styles.shots}>
            {content.shots.map((shot, index) => (
              <ShotFrame
                key={shot.file}
                images={[
                  {
                    src: mediaUrl(project, shot.file),
                    alt: `${project.name}, ${text.screen} ${index + 1}`,
                    width: shot.width,
                    height: shot.height,
                  },
                ]}
                crop="none"
                sizes="(max-width: 1800px) 100vw, 1800px"
                missing={text.imageMissing}
                zoomLabel={text.zoom}
              />
            ))}
          </div>
        </>
      )}

      {review && (
        <figure className={styles.review} data-tone="dark">
          <blockquote lang="en">{review.text}</blockquote>
          <figcaption>
            <b>{review.author}</b>
            {"role" in review && <span>{review.role[locale]}</span>}
          </figcaption>
        </figure>
      )}

      <Link
        className={styles.next}
        data-tone="dark"
        data-transition="portal"
        href={localePath(locale, `/projects/${next.slug}`)}
      >
        <span>
          <small>{text.next}</small>
          <b>{next.name}</b>
        </span>
        <span className={styles.preview}>
          <Picture
            src={mediaUrl(next, next.cover.file)}
            alt=""
            width={next.cover.width}
            height={next.cover.height}
            sizes="(max-width: 760px) 40vw, 27vw"
            missing=""
          />
        </span>
      </Link>
    </article>
  );
}
