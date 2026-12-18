"use client";

import { useId, useState, type CSSProperties } from "react";
import type { Shot } from "@/content/types";
import { Picture } from "./Picture";
import styles from "@/app/[lang]/projects/[slug]/project.module.css";

type ChapterShotsProps = {
  title: string;
  text: string;
  shots: (Shot & { src: string; label: string })[];
  tabs?: string[];
  tabsLabel: string;
  crop?: string;
  missing: string;
};

export function ChapterShots({
  title,
  text,
  shots,
  tabs,
  tabsLabel,
  crop,
  missing,
}: ChapterShotsProps) {
  const [shown, setShown] = useState(0);
  const panel = useId();
  const full = crop === "none";

  return (
    <li className={styles.chapter}>
      <div className={styles.say}>
        <h3>{title}</h3>
        <p>{text}</p>
        {tabs && (
          <div className={styles.tabs} role="group" aria-label={tabsLabel}>
            {tabs.map((tab, index) => (
              <button
                key={tab}
                type="button"
                data-fill=""
                aria-pressed={shown === index}
                aria-controls={panel}
                onClick={() => setShown(index)}
              >
                {tab}
              </button>
            ))}
          </div>
        )}
      </div>
      <figure
        id={panel}
        className={styles.shot}
        data-full={full || undefined}
        style={crop && !full ? ({ "--crop": crop } as CSSProperties) : undefined}
      >
        {shots.map((shot, index) => (
          <Picture
            key={shot.file}
            src={shot.src}
            alt={shot.label}
            width={shot.width}
            height={shot.height}
            sizes="(max-width: 760px) 100vw, 64vw"
            hidden={index !== shown}
            missing={missing}
          />
        ))}
      </figure>
    </li>
  );
}
