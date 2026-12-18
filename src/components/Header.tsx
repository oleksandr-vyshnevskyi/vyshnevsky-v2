"use client";

import gsap from "gsap";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { Dictionary } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { clamp, mix } from "@/lib/math";
import { site } from "@/lib/site";
import { Action } from "./Action";
import styles from "./Header.module.css";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { SectionLink } from "./SectionLink";

const PROBE = 36;
const HIDE_SPEED = 60;

type HeaderProps = { locale: Locale; nav: Dictionary["nav"]; language: string };

export function Header({ locale, nav, language }: HeaderProps) {
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const home = localePath(locale);

  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const darkSections = [...document.querySelectorAll("[data-tone='dark']")];
    let lastY = window.scrollY;
    let speed = 0;
    element.removeAttribute("data-hidden");

    const update = (_time: number, delta: number) => {
      const dt = clamp(delta / 1000, 0.001, 0.05);
      const y = window.scrollY;
      speed = mix(speed, (y - lastY) / dt, 1 - Math.exp(-dt * 14));
      lastY = y;

      const onDark = darkSections.some((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top < PROBE && bottom > PROBE;
      });
      element.toggleAttribute("data-on-dark", onDark);

      const held = [...document.querySelectorAll("[data-hold-header]")].some((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top < 40 && bottom > window.innerHeight - 10;
      });

      if (held || y < window.innerHeight * 0.4 || speed < -HIDE_SPEED) {
        element.removeAttribute("data-hidden");
      } else if (speed > HIDE_SPEED) {
        element.setAttribute("data-hidden", "");
      }
    };

    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, [pathname]);

  return (
    <header ref={header} className={styles.header}>
      <SectionLink home={home} className={styles.logo} aria-label={site.name}>
        <Logo />
      </SectionLink>
      <nav className={styles.nav} aria-label={nav.label}>
        <SectionLink home={home} section="work">
          {nav.work}
        </SectionLink>
        <SectionLink home={home} section="about">
          {nav.about}
        </SectionLink>
        <Action
          href={localePath(locale, "/contact")}
          data-transition="portal"
          data-glass="0"
          data-duration="1.5"
        >
          {nav.contact}
        </Action>
        <LanguageSwitch locale={locale} label={language} className={styles.language} />
      </nav>
    </header>
  );
}
