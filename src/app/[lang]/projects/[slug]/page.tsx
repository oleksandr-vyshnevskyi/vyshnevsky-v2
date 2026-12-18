import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Action } from "@/components/Action";
import { ChapterShots } from "@/components/ChapterShots";
import { Picture } from "@/components/Picture";
import { ProjectVideo } from "@/components/ProjectVideo";
import { getDictionary } from "@/content";
import { findProject, nextProject, projects } from "@/content/projects";
import { findReview } from "@/content/reviews";
import type { Project } from "@/content/types";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { mediaUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/site";
import styles from "./project.module.css";

type Props = PageProps<"/[lang]/projects/[slug]">;

export const dynamicParams = false;

export const generateStaticParams = () => projects.map((project) => ({ slug: project.slug }));

async function load(params: Props["params"]) {
  const { lang, slug } = await params;
  const project = findProject(slug);
  if (!isLocale(lang) || !project) notFound();
  return { locale: lang, project };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, project } = await load(params);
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

export default async function ProjectPage({ params }: Props) {
  const { locale, project } = await load(params);
  const text = getDictionary(locale).project;
  const { content } = project;
  const review = project.review && findReview(project.review);
  const next = nextProject(project.slug);

  return (
    <article className={styles.page}>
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
                crop={chapter.crop}
                missing={text.imageMissing}
                shots={chapter.shots.map((shot) => ({
                  ...shot,
                  src: mediaUrl(project, shot.file),
                  label: shot.alt[locale],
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
              <figure key={shot.file} className={styles.shot} data-full="">
                <Picture
                  src={mediaUrl(project, shot.file)}
                  alt={`${project.name}, ${text.screen} ${index + 1}`}
                  width={shot.width}
                  height={shot.height}
                  sizes="(max-width: 1800px) 100vw, 1800px"
                  missing={text.imageMissing}
                />
              </figure>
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
