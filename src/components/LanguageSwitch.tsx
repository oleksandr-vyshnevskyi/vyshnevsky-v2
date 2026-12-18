"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type MouseEvent } from "react";
import { isPlainClick } from "@/lib/click";
import { localePath, otherLocale, stripLocale, type Locale } from "@/lib/i18n";
import { prefersMotion } from "@/lib/motion";

const FADE_OUT = 160;
const GIVE_UP = 4000;

const fadePage = (out: boolean) =>
  document.documentElement.toggleAttribute("data-switching", out);

type LanguageSwitchProps = { locale: Locale; label: string; className?: string };

export function LanguageSwitch({ locale, label, className }: LanguageSwitchProps) {
  const router = useRouter();
  const next = otherLocale(locale);
  const href = localePath(next, stripLocale(usePathname()));
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const finish = () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
      fadePage(false);
    };
    finish();
    return finish;
  }, [locale]);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainClick(event) || !prefersMotion()) return;
    event.preventDefault();
    if (timers.current.length) return;
    fadePage(true);
    timers.current = [
      window.setTimeout(() => router.push(href, { scroll: false }), FADE_OUT),
      window.setTimeout(() => {
        timers.current = [];
        fadePage(false);
      }, GIVE_UP),
    ];
  };

  return (
    <Link
      href={href}
      hrefLang={next}
      lang={next}
      scroll={false}
      aria-label={label}
      className={className}
      onClick={onClick}
    >
      {next.toUpperCase()}
    </Link>
  );
}
