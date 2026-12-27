"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Action } from "@/components/Action";
import { Lip } from "@/components/Lip";
import { Picture } from "@/components/Picture";
import type { Dictionary } from "@/content/types";
import { prefersMotion } from "@/lib/motion";
import { getLenis, scrollToY } from "@/lib/scroll";
import { supportsWebGL2 } from "@/webgl/gl";
import { createRibbon } from "@/webgl/ribbon";
import styles from "./Work.module.css";

export type ShowcaseItem = {
  slug: string;
  name: string;
  href: string;
  line: string;
  kind: string;
  stack: string;
  image: string;
  texture: string;
  thumb: string;
  width: number;
  height: number;
  video?: string;
};

type Mode = "flat" | "ribbon" | "list";

type ShowcaseProps = {
  items: ShowcaseItem[];
  text: Dictionary["work"];
  missing: string;
  allHref: string;
};

const CAPTION_SWAP = 200;

export function WorkShowcase({ items, text, missing, allHref }: ShowcaseProps) {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const openLink = useRef<HTMLAnchorElement>(null);
  const ribbon = useRef<ReturnType<typeof createRibbon>>(null);
  const [mode, setMode] = useState<Mode>("flat");
  const [active, setActive] = useState(0);
  const [caption, setCaption] = useState(0);

  useEffect(() => {
    if (!supportsWebGL2()) return;
    const frame = requestAnimationFrame(() => setMode("ribbon"));
    return () => cancelAnimationFrame(frame);
  }, []);

  const live = mode !== "flat";

  useEffect(() => {
    if (!live || !section.current || !pin.current || !canvas.current) return;
    try {
      ribbon.current = createRibbon({
        section: section.current,
        pin: pin.current,
        canvas: canvas.current,
        items: items.map(({ texture, video }) => ({ image: texture, video })),
        onActive: setActive,
        onOpen: () => openLink.current?.click(),
        still: !prefersMotion(),
      });
    } catch {
      ribbon.current = null;
    }
    if (!ribbon.current) setMode("flat");
    getLenis()?.resize();
    return () => {
      ribbon.current?.destroy();
      ribbon.current = null;
    };
  }, [live, items]);

  useEffect(() => {
    if (active === caption) return;
    const timer = window.setTimeout(() => setCaption(active), CAPTION_SWAP);
    return () => window.clearTimeout(timer);
  }, [active, caption]);

  const toggleList = () => {
    const next = mode === "list" ? "ribbon" : "list";
    setMode(next);
    ribbon.current?.pause(next === "list");
    requestAnimationFrame(() => {
      getLenis()?.resize();
      const top = (section.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
      if (next === "list") scrollToY(top, { immediate: true });
      else ribbon.current?.goTo(active, 0);
    });
  };

  const shown = items[caption];
  const swapping = active !== caption;

  return (
    <section
      ref={section}
      id="work"
      tabIndex={-1}
      className={styles.work}
      data-mode={mode}
      data-tone="dark"
      data-hold-header={mode === "ribbon" || undefined}
      aria-label={text.title}
    >
      <Lip colour="var(--deep)" />
      <h2 className={styles.title}>{text.title}</h2>

      {mode === "flat" && (
        <>
          <ul className={styles.strip}>
            {items.map((item) => (
              <li key={item.slug}>
                <Link href={item.href} data-transition="sheet">
                  <span className={styles.frame}>
                    <Picture
                      src={item.image}
                      alt=""
                      width={item.width}
                      height={item.height}
                      sizes="(max-width: 760px) 80vw, 820px"
                      missing={missing}
                    />
                  </span>
                  <b>{item.name}</b>
                  <span>{item.line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Action className={styles.all} href={allHref}>
            {text.all}
          </Action>
        </>
      )}

      {live && (
        <div ref={pin} className={styles.pin}>
          <canvas ref={canvas} className={styles.ribbon} aria-hidden="true" />
          {mode === "ribbon" && (
            <div className={styles.caption}>
              <div className={styles.text} data-swapping={swapping || undefined} aria-live="polite">
                <h3>{shown.name}</h3>
                <p>{shown.line}</p>
              </div>
              <Action
                look="button"
                className={styles.open}
                href={shown.href}
                data-transition="sheet"
                ref={openLink}
                aria-label={`${text.open}: ${shown.name}`}
              >
                {text.open}
              </Action>
            </div>
          )}
          {mode === "list" && (
            <ul className={styles.rows}>
              {items.map((item) => (
                <li key={item.slug} data-string="row" data-preview={item.thumb}>
                  <Link href={item.href} data-transition="sheet">
                    <b>{item.name}</b>
                    <span>{item.kind}</span>
                    <span>{item.stack}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className={styles.foot}>
            {mode === "ribbon" && (
              <div className={styles.names}>
                {items.map((item, index) => (
                  <button
                    key={item.slug}
                    type="button"
                    aria-current={index === active}
                    onClick={() => ribbon.current?.goTo(index)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            )}
            <div className={styles.sets}>
              <Link className={styles.mode} href={allHref}>
                {text.all}
              </Link>
              <button type="button" className={styles.mode} onClick={toggleList}>
                {mode === "list" ? text.ribbon : text.list}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
