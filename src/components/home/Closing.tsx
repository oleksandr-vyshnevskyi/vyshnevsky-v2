import { Action } from "@/components/Action";
import { Lip } from "@/components/Lip";
import { Logo } from "@/components/Logo";
import { SectionLink } from "@/components/SectionLink";
import type { Dictionary } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import styles from "./Closing.module.css";

type ClosingProps = { locale: Locale; text: Dictionary["closing"]; cv: string };

export function Closing({ locale, text, cv }: ClosingProps) {
  const [before, accent, after] = text.title;

  return (
    <section className={styles.closing} aria-label={text.label}>
      <Lip colour="var(--light)" />
      <div className={styles.top}>
        <div>
          <h2>
            {before}
            <span>{accent}</span>
            {after}
          </h2>
          <div className={styles.row}>
            <Action
              look="button"
              href={localePath(locale, "/contact")}
              data-transition="portal"
              data-glass="0"
              data-duration="1.5"
            >
              {text.touch}
            </Action>
            <Action href={site.cv[locale]}>{cv}</Action>
          </div>
        </div>
        <div className={styles.mark} aria-hidden="true">
          <Logo power={0.62} intro={{ from: 92, rest: "visible" }} tint />
        </div>
      </div>
      <div className={styles.base}>
        <span>{site.name}</span>
        <SectionLink home={localePath(locale)} section="main">
          {text.up}
        </SectionLink>
      </div>
    </section>
  );
}
