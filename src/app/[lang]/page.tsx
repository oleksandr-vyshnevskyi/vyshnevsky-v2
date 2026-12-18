import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Action } from "@/components/Action";
import { getDictionary } from "@/content";
import { projects } from "@/content/projects";
import { isLocale } from "@/lib/i18n";
import { pageMetadata, site } from "@/lib/site";
import styles from "./page.module.css";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ locale: lang, path: "/", ...getDictionary(lang).meta.home });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = getDictionary(lang);
  const { github, linkedin } = site.profiles;

  return (
    <>
      <section className={styles.hero}>
        <h1>
          Oleksandr <span>Vyshnevskyi</span>
        </h1>
        <div className={styles.intro}>
          <p>
            {text.hero.role} <span>{text.hero.lead}</span>
          </p>
          <div className={styles.actions}>
            <Action look="button" href={site.cv[lang]}>
              {text.hero.cv}
            </Action>
            <Action href={github.url}>{github.label}</Action>
            <Action href={linkedin.url}>{linkedin.label}</Action>
          </div>
        </div>
      </section>

      <section id="about" tabIndex={-1} className={styles.about}>
        <h2>{text.about.statement}</h2>
        <p>{text.about.bio}</p>
      </section>

      <section id="work" tabIndex={-1} className={styles.work} data-tone="dark">
        <h2>{text.work.title}</h2>
        <ul>
          {projects.map((project) => (
            <li key={project.slug} data-string="row">
              <h3>{project.name}</h3>
              <span>{project.kind[lang]}</span>
              <span>{project.stack}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
