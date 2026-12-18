"use client";

import { useId, useState } from "react";
import styles from "@/views/project.module.css";
import { ShotFrame, type ShotImage } from "./ShotFrame";

type ChapterShotsProps = {
  title: string;
  text: string;
  shots: ShotImage[];
  tabs?: string[];
  tabsLabel: string;
  zoomLabel: string;
  crop?: string;
  missing: string;
};

export function ChapterShots({
  title,
  text,
  shots,
  tabs,
  tabsLabel,
  zoomLabel,
  crop,
  missing,
}: ChapterShotsProps) {
  const [shown, setShown] = useState(0);
  const panel = useId();

  return (
    <li className={styles.chapter}>
      <div className={styles.say}>
        <h2>{title}</h2>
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
      <ShotFrame
        id={panel}
        images={shots}
        shown={shown}
        sizes="(max-width: 760px) 100vw, 64vw"
        crop={crop}
        missing={missing}
        zoomLabel={zoomLabel}
      />
    </li>
  );
}
