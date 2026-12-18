import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Closing } from "@/components/home/Closing";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Reviews } from "@/components/home/Reviews";
import { Work } from "@/components/home/Work";
import { getDictionary } from "@/content";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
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

  return (
    <>
      <Hero locale={lang} text={text.hero} />
      <section id="about" tabIndex={-1} className={styles.about}>
        <h2>{text.about.statement}</h2>
        <p>{text.about.bio}</p>
      </section>
      <Work locale={lang} text={text.work} missing={text.project.imageMissing} />
      <Experience text={text.experience} tools={text.tools} />
      <Reviews locale={lang} text={text.reviews} />
      <Closing locale={lang} text={text.closing} cv={text.hero.cv} />
    </>
  );
}
