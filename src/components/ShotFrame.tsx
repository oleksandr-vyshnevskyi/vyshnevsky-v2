"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { clamp } from "@/lib/math";
import { prefersMotion } from "@/lib/motion";
import { attachLoupe } from "@/webgl/loupe";
import { Picture } from "./Picture";
import styles from "./ShotFrame.module.css";

const REVEAL = 800;

export type ShotImage = { src: string; alt: string; width: number; height: number };

type ShotFrameProps = {
  images: ShotImage[];
  shown?: number;
  sizes: string;
  crop?: string;
  missing: string;
  zoomLabel: string;
  id?: string;
};

export function ShotFrame({
  images,
  shown = 0,
  sizes,
  crop,
  missing,
  zoomLabel,
  id,
}: ShotFrameProps) {
  const frame = useRef<HTMLElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const loupe = useRef<ReturnType<typeof attachLoupe> | null>(null);
  const [current, setCurrent] = useState(shown);
  const [incoming, setIncoming] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const gone = useRef(false);
  const [warm, setWarm] = useState(false);
  const full = crop === "none";

  useEffect(() => {
    const element = frame.current;
    if (!element || images.length < 2) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        watcher.disconnect();
        setWarm(true);
      },
      { rootMargin: "600px 0px" },
    );
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [images.length]);

  useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
    };
  }, []);

  useEffect(() => {
    const element = frame.current;
    const area = pane.current;
    if (!element || !area || !window.matchMedia("(hover: hover)").matches) return;
    loupe.current = attachLoupe(element, area);
    return () => {
      loupe.current?.destroy();
      loupe.current = null;
    };
  }, []);

  const zoom = (on: boolean, at?: { x: number; y: number }) => {
    const area = pane.current;
    if (!area) return;
    loupe.current?.hide();
    if (on) area.style.height = `${area.clientHeight}px`;
    else area.style.removeProperty("height");
    setZoomed(on);
    requestAnimationFrame(() => {
      if (!on) {
        area.scrollLeft = area.scrollTop = 0;
        return;
      }
      const kx = at ? at.x : 0.5;
      const ky = at ? at.y : 0.2;
      area.scrollLeft = (area.scrollWidth - area.clientWidth) * kx;
      area.scrollTop = (area.scrollHeight - area.clientHeight) * ky;
    });
  };

  useEffect(() => {
    if (shown === current || incoming !== null) return;
    const area = pane.current;
    const next = area?.querySelectorAll("img")[shown];
    if (!area || !next) {
      const frameId = requestAnimationFrame(() => setCurrent(shown));
      return () => cancelAnimationFrame(frameId);
    }
    const run = async () => {
      if (zoomed) zoom(false);
      setIncoming(shown);
      const side = shown > current ? "100%" : "0%";
      const fade = !prefersMotion();
      next.style.zIndex = "1";
      if (fade) next.style.opacity = "0";
      else next.style.clipPath = `circle(0px at ${side} 50%)`;
      await Promise.race([next.decode().catch(() => {}), new Promise((r) => setTimeout(r, 500))]);
      if (fade) {
        await next
          .animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "ease-out" })
          .finished.catch(() => {});
        next.style.removeProperty("opacity");
        next.style.removeProperty("z-index");
        if (gone.current) return;
        setCurrent(shown);
        setIncoming(null);
        return;
      }
      const far = Math.hypot(area.offsetWidth, area.offsetHeight / 2) + 10;
      const start = performance.now();
      await new Promise<void>((resolve) => {
        const step = (now: number) => {
          if (gone.current) return resolve();
          const t = clamp((now - start) / REVEAL, 0, 1);
          next.style.clipPath = `circle(${(1 - (1 - t) ** 3) * far}px at ${side} 50%)`;
          if (t < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      });
      next.style.removeProperty("clip-path");
      next.style.removeProperty("z-index");
      if (gone.current) return;
      setCurrent(shown);
      setIncoming(null);
    };
    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  const onPaneClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    zoom(!zoomed, {
      x: (event.clientX - box.left) / box.width,
      y: (event.clientY - box.top) / box.height,
    });
  };

  return (
    <figure
      ref={frame}
      id={id}
      className={styles.shot}
      data-full={full || undefined}
      style={crop && !full ? ({ "--crop": crop } as CSSProperties) : undefined}
    >
      <div
        ref={pane}
        className={styles.pane}
        data-zoomed={zoomed || undefined}
        tabIndex={zoomed ? 0 : undefined}
        onClick={onPaneClick}
      >
        {images.map((image, index) => (
          <Picture
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            hidden={index !== current && index !== incoming}
            loading={warm || index === current ? "eager" : "lazy"}
            missing={missing}
          />
        ))}
      </div>
      <button
        type="button"
        className={styles.zoom}
        data-fill=""
        aria-pressed={zoomed}
        aria-label={zoomLabel}
        onClick={() => zoom(!zoomed)}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path stroke="currentColor" strokeWidth="1.7" d="M8 1v14M1 8h14" />
        </svg>
      </button>
    </figure>
  );
}
