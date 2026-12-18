"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { stripLocale } from "@/lib/i18n";
import { isPlainClick } from "@/lib/click";
import { scrollToTarget } from "@/lib/scroll";
import { Action } from "./Action";

type SectionLinkProps = Omit<ComponentProps<"a">, "href"> & {
  home: string;
  section?: string;
};

export function SectionLink({ home, section, ...rest }: SectionLinkProps) {
  const isHome = stripLocale(usePathname()) === "/";
  const href = section ? `${home}#${section}` : home;

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(section ?? "main");
    if (!isHome || !target || !isPlainClick(event)) return;
    event.preventDefault();
    window.history.replaceState(null, "", href);
    scrollToTarget(section ? target : 0);
    target.focus({ preventScroll: true });
  };

  if (section) return <Action href={href} onClick={onClick} {...rest} />;
  return <Link href={href} onClick={onClick} {...rest} />;
}
