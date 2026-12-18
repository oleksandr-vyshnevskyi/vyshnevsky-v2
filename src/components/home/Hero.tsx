import Image from "next/image";
import { Action } from "@/components/Action";
import { HeroLens } from "./HeroLens";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import styles from "./Hero.module.css";

export function Hero({ locale, text }: { locale: Locale; text: Dictionary["hero"] }) {
  const { github, linkedin } = site.profiles;
  const [first, last] = site.name.split(" ");

  return (
    <section className={styles.hero}>
      <h1 className={styles.name}>
        <span>{first}</span> <span>{last}</span>
      </h1>
      <Image
        className={styles.portrait}
        src="/media/portrait.webp"
        alt=""
        width={900}
        height={1157}
        sizes="(max-width: 760px) 100vw, 60vw"
        preload
      />
      <HeroLens colour="/media/portrait-colour.webp" className={styles.canvas} />
      <p className={styles.lead}>
        {text.role} <span>{text.lead}</span>
      </p>
      <div className={styles.actions}>
        <Action look="button" href={site.cv[locale]}>
          {text.cv}
        </Action>
        <Action href={github.url}>{github.label}</Action>
        <Action href={linkedin.url}>{linkedin.label}</Action>
      </div>
    </section>
  );
}
