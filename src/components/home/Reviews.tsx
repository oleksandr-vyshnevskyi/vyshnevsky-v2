"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type TouchEvent } from "react";
import { clamp } from "@/lib/math";
import { prefersMotion } from "@/lib/motion";
import { Lip } from "@/components/Lip";
import { reviews } from "@/content/reviews";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import styles from "./Reviews.module.css";

const SWIPE = 48;
const LONG = 190;
const WIPE = 900;
const SHIFT = 46;

function Stars({ label }: { label: string }) {
  return (
    <span className={styles.stars} role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 20 20" aria-hidden="true">
          <path
            fill="currentColor"
            d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1.05 5.9L10 14.9l-5.25 2.8 1.05-5.9L1.5 7.7l5.9-.8z"
          />
        </svg>
      ))}
    </span>
  );
}

function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        d={back ? "M17 10H3.5M9.5 4l-6 6 6 6" : "M3 10h13.5M10.5 4l6 6-6 6"}
      />
    </svg>
  );
}

type ReviewsProps = { locale: Locale; text: Dictionary["reviews"] };

export function Reviews({ locale, text }: ReviewsProps) {
  const [shown, setShown] = useState(0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const start = useRef<[number, number] | null>(null);
  const deck = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const turn = async (step: number, origin?: { x: number; y: number }) => {
    if (busy.current) return;
    const next = (shown + step + reviews.length) % reviews.length;
    const area = deck.current;
    const figure = area?.children[next] as HTMLElement | undefined;
    if (!area || !figure) {
      setShown(next);
      return;
    }
    busy.current = true;
    if (!prefersMotion()) {
      const leaving = area.children[shown] as HTMLElement | undefined;
      setIncoming(next);
      await new Promise((resolve) => requestAnimationFrame(resolve));
      await Promise.all([
        leaving
          ?.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 320,
            easing: "cubic-bezier(0.4, 0, 1, 1)",
            fill: "forwards",
          })
          .finished.catch(() => {}),
        figure
          .animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 520,
            delay: 140,
            easing: "cubic-bezier(0, 0, 0.2, 1)",
            fill: "backwards",
          })
          .finished.catch(() => {}),
      ]);
      setShown(next);
      setIncoming(null);
      await new Promise((resolve) => requestAnimationFrame(resolve));
      leaving?.getAnimations().forEach((animation) => animation.cancel());
      busy.current = false;
      return;
    }
    const box = area.getBoundingClientRect();
    const x = origin?.x ?? (step > 0 ? box.width : 0);
    const y = origin?.y ?? box.height * 0.6;
    const far = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y)) + 10;
    const quote = figure.querySelector("blockquote");
    figure.style.clipPath = `circle(0px at ${x}px ${y}px)`;
    setIncoming(next);
    const begin = performance.now();
    await new Promise<void>((resolve) => {
      const frame = (now: number) => {
        const t = clamp((now - begin) / WIPE, 0, 1);
        const k = 1 - (1 - t) ** 3.4;
        figure.style.clipPath = `circle(${k * far}px at ${x}px ${y}px)`;
        if (quote) quote.style.transform = `translateX(${(1 - k) * step * SHIFT}px)`;
        if (t < 1) requestAnimationFrame(frame);
        else resolve();
      };
      requestAnimationFrame(frame);
    });
    figure.style.removeProperty("clip-path");
    quote?.style.removeProperty("transform");
    setShown(next);
    setIncoming(null);
    busy.current = false;
  };

  const fromButton = (step: number, event: MouseEvent<HTMLButtonElement>) => {
    const area = deck.current?.getBoundingClientRect();
    const button = event.currentTarget.getBoundingClientRect();
    if (!area) return void turn(step);
    void turn(step, {
      x: button.left + button.width / 2 - area.left,
      y: button.top + button.height / 2 - area.top,
    });
  };

  const onTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0];
    start.current = [touch.clientX, touch.clientY];
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (!start.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.current[0];
    const dy = touch.clientY - start.current[1];
    start.current = null;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5) void turn(dx < 0 ? 1 : -1);
  };

  return (
    <section
      className={styles.reviews}
      aria-roledescription="carousel"
      aria-label={text.title}
      data-tone="dark"
      style={
        {
          "--tone": (incoming ?? shown) % 2 ? "var(--lens-deep)" : "var(--lens)",
        } as CSSProperties
      }
    >
      <Lip colour="var(--tone)" />
      <div
        ref={deck}
        className={styles.deck}
        aria-live="polite"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {reviews.map((review, index) => (
          <figure
            key={review.id}
            className={styles.review}
            data-shown={index === shown || undefined}
            data-incoming={index === incoming || undefined}
            aria-hidden={index !== shown}
            inert={index !== shown}
          >
            <blockquote lang="en" data-long={review.text.length > LONG || undefined}>
              {review.text}
            </blockquote>
            <figcaption>
              <b>{review.author}</b>
              {"role" in review && <span>{review.role[locale]}</span>}
              <span>
                {"stars" in review && <Stars label={text.stars} />}
                {review.source[locale]}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.turn}>
        <button
          type="button"
          data-fill=""
          aria-label={text.previous}
          onClick={(event) => fromButton(-1, event)}
        >
          <Arrow back />
        </button>
        <button
          type="button"
          data-fill=""
          aria-label={text.next}
          onClick={(event) => fromButton(1, event)}
        >
          <Arrow />
        </button>
      </div>
    </section>
  );
}
