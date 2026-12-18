"use client";

import { useEffect, useRef, useState } from "react";
import { PREVIOUS } from "@/effects/Transitions";
import { Action } from "./Action";

type ContactCloseProps = { home: string; label: string; className?: string };

export function ContactClose({ home, label, className }: ContactCloseProps) {
  const link = useRef<HTMLAnchorElement>(null);
  const [href, setHref] = useState(home);

  useEffect(() => {
    try {
      const previous = sessionStorage.getItem(PREVIOUS);
      if (previous && !previous.endsWith("/contact")) {
        const frame = requestAnimationFrame(() => setHref(previous));
        return () => cancelAnimationFrame(frame);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") link.current?.click();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Action
      ref={link}
      look="button"
      className={className}
      href={href}
      data-transition="portal"
      data-glass="0"
      data-duration="1"
    >
      {label}
    </Action>
  );
}
