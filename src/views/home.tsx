import type { Metadata } from "next";
import { Closing } from "@/components/home/Closing";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Lip } from "@/components/Lip";
import { PersonData } from "@/components/PersonData";
import { Reviews } from "@/components/home/Reviews";
import { Work } from "@/components/home/Work";
import { getDictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import styles from "./home.module.css";

export const homeMetadata = (locale: Locale): Metadata =>
  pageMetadata({ locale, path: "/", ...getDictionary(locale).meta.home });

export function HomeView({ locale: lang }: { locale: Locale }) {
  const text = getDictionary(lang);

  return (
    <>
      <PersonData />
      <Hero locale={lang} text={text.hero} />
      <section id="about" tabIndex={-1} className={styles.about}>
        <Lip colour="var(--light)" rise />
        <Statement text={text.about.statement} />
        <p>{text.about.bio}</p>
      </section>
      <Work locale={lang} text={text.work} missing={text.project.imageMissing} />
      <Experience text={text.experience} tools={text.tools} />
      <Reviews locale={lang} text={text.reviews} />
      <Closing locale={lang} text={text.closing} cv={text.hero.cv} />
    </>
  );
}
