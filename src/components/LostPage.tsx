"use client";

import { useParams } from "next/navigation";
import type { Dictionary, Localized } from "@/content/types";
import { localePath } from "@/lib/i18n";
import { Action } from "./Action";
import styles from "./LostPage.module.css";

export function LostPage({ text }: { text: Localized<Dictionary["lost"]> }) {
  const locale = useParams<{ lang: string }>().lang === "pl" ? "pl" : "en";
  const { title, text: details, home } = text[locale];

  return (
    <section className={styles.lost}>
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <div>
        <h1>{title}</h1>
        <p>{details}</p>
        <Action look="button" href={localePath(locale)}>
          {home}
        </Action>
      </div>
    </section>
  );
}
