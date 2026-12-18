"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { clamp } from "@/lib/math";
import { whenMotionAllowed } from "@/lib/motion";

const DIM = 0.16;

export function Statement({ text }: { text: string }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = heading.current;
    if (!element) return;
    const words = [...element.querySelectorAll<HTMLSpanElement>("span")];

    return whenMotionAllowed(() => {
      const shown = words.map(() => -1);
      const tick = () => {
        const height = window.innerHeight;
        const box = element.getBoundingClientRect();
        if (box.top > height || box.bottom < 0) {
          words.forEach((word, i) => {
            if (shown[i] === 1) return;
            shown[i] = 1;
            word.style.opacity = "1";
          });
          return;
        }
        const progress =
          clamp((height * 0.86 - box.top) / (box.height + height * 0.32), 0, 1) *
          (words.length + 3);
        words.forEach((word, i) => {
          const opacity = clamp((progress - i) / 3, DIM, 1);
          if (shown[i] === opacity) return;
          shown[i] = opacity;
          word.style.opacity = String(opacity);
        });
      };
      tick();
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        words.forEach((word) => word.style.removeProperty("opacity"));
      };
    });
  }, [text]);

  return (
    <h2 ref={heading}>
      {text.split(" ").map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </h2>
  );
}
