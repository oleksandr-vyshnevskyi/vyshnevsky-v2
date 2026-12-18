"use client";

import { useRef, useState, type TouchEvent } from "react";
import { Lip } from "@/components/Lip";
import { reviews } from "@/content/reviews";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import styles from "./Reviews.module.css";

const SWIPE = 48;
const LONG = 190;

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
  const start = useRef<[number, number] | null>(null);
  const turn = (step: number) =>
    setShown((index) => (index + step + reviews.length) % reviews.length);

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
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx < 0 ? 1 : -1);
  };

  return (
    <section
      className={styles.reviews}
      aria-roledescription="carousel"
      aria-label={text.title}
      data-tone="dark"
    >
      <Lip colour="var(--lens)" />
      <div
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
        <button type="button" data-fill="" aria-label={text.previous} onClick={() => turn(-1)}>
          <Arrow back />
        </button>
        <button type="button" data-fill="" aria-label={text.next} onClick={() => turn(1)}>
          <Arrow />
        </button>
      </div>
    </section>
  );
}
