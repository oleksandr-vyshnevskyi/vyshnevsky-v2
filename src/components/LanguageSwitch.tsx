"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { isPlainClick } from "@/lib/click";
import { localePath, otherLocale, stripLocale, type Locale } from "@/lib/i18n";
import { prefersMotion } from "@/lib/motion";
import { rememberPlace } from "@/lib/place";

const FADE_OUT = 160;

type LanguageSwitchProps = { locale: Locale; label: string; className?: string };

export function LanguageSwitch({ locale, label, className }: LanguageSwitchProps) {
  const next = otherLocale(locale);
  const href = localePath(next, stripLocale(usePathname()));

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    rememberPlace(href);
    if (!prefersMotion()) {
      window.location.assign(href);
      return;
    }
    document.documentElement.setAttribute("data-switching", "");
    window.setTimeout(() => window.location.assign(href), FADE_OUT);
  };

  return (
    <a
      href={href}
      hrefLang={next}
      lang={next}
      aria-label={`${next.toUpperCase()}, ${label}`}
      className={className}
      data-track="language"
      data-track-to={next}
      onClick={onClick}
    >
      {next.toUpperCase()}
    </a>
  );
}
