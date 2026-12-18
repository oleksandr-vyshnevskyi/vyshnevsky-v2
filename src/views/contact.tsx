import type { Metadata } from "next";
import { Action } from "@/components/Action";
import { ContactClose } from "@/components/ContactClose";
import { CopyEmail } from "@/components/CopyEmail";
import { getDictionary } from "@/content";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata, site } from "@/lib/site";
import styles from "./contact.module.css";

export const contactMetadata = (locale: Locale): Metadata =>
  pageMetadata({ locale, path: "/contact", ...getDictionary(locale).meta.contact });

export function ContactView({ locale: lang }: { locale: Locale }) {
  const text = getDictionary(lang).contact;

  return (
    <section className={styles.contact} data-tone="dark">
      <ContactClose home={localePath(lang)} label={text.close} className={styles.close} />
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
