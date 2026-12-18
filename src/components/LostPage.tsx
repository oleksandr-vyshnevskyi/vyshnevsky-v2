import type { Dictionary } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { Action } from "./Action";
import styles from "./LostPage.module.css";

type LostPageProps = { locale: Locale; text: Dictionary["lost"] };

export function LostPage({ locale, text }: LostPageProps) {
  const { title, text: details, home, projects } = text;

  return (
    <section className={styles.lost}>
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <div>
        <h1>{title}</h1>
        <p>{details}</p>
        <div className={styles.links}>
          <Action look="button" href={localePath(locale)}>
            {home}
          </Action>
          <Action href={localePath(locale, "/projects")} data-transition="portal">
            {projects}
          </Action>
        </div>
      </div>
    </section>
  );
}
