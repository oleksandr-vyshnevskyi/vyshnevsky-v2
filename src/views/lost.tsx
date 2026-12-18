import type { Metadata } from "next";
import { LostPage } from "@/components/LostPage";
import { getDictionary } from "@/content";
import type { Locale } from "@/lib/i18n";

export const lostMetadata = (locale: Locale): Metadata => ({
  title: getDictionary(locale).meta.lost,
});

export function LostView({ locale }: { locale: Locale }) {
  return <LostPage locale={locale} text={getDictionary(locale).lost} />;
}
