import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { pl } from "./pl";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = { en, pl };

export const getDictionary = (locale: Locale) => dictionaries[locale];
