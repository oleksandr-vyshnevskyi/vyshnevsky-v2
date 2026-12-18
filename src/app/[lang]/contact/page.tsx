import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Action } from "@/components/Action";
import { CopyEmail } from "@/components/CopyEmail";
import { getDictionary } from "@/content";
import { isLocale } from "@/lib/i18n";
import { pageMetadata, site } from "@/lib/site";
import styles from "./contact.module.css";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ locale: lang, path: "/contact", ...getDictionary(lang).meta.contact });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = getDictionary(lang).contact;

  return (
    <section className={styles.contact} data-tone="dark">
      <div>
        <h1>{text.invite}</h1>
        {site.email && <CopyEmail email={site.email} text={text} />}
      </div>
      <ul>
        {site.email && (
          <li>
            <Action href={`mailto:${site.email}`}>{text.mailApp}</Action>
          </li>
        )}
        {Object.values(site.profiles).map((profile) => (
          <li key={profile.label}>
            <Action href={profile.url}>{profile.label}</Action>
          </li>
        ))}
      </ul>
    </section>
  );
}
