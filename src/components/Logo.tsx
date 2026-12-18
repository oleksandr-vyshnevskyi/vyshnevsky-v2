"use client";

import { useEffect, useId, useRef } from "react";
import { animateMark, markPath, MARKS, type MarkIntro, type MarkName } from "@/lib/lens-mark";
import { whenMotionAllowed } from "@/lib/motion";

type LogoProps = {
  mark?: MarkName;
  power?: number;
  intro?: MarkIntro;
  tint?: boolean;
};

export function Logo({ mark = "logo", power = 0.5, intro, tint = false }: LogoProps) {
  const svg = useRef<SVGSVGElement>(null);
  const ink = useRef<SVGPathElement>(null);
  const glass = useRef<SVGPathElement>(null);
  const eye = useRef<SVGCircleElement>(null);
  const clip = useId();
  const { width, home } = MARKS[mark];
  const resting = markPath(mark);
  const from = intro?.from;
  const rest = intro?.rest;

  useEffect(() => {
    const image = svg.current;
    const shape = ink.current;
    const host = image?.parentElement;
    if (!image || !shape || !host) return;
    const start = from === undefined || rest === undefined ? undefined : { from, rest };
    return whenMotionAllowed(() =>
      animateMark(
        { host, svg: image, ink: shape, tint: glass.current, eye: eye.current },
        mark,
        power,
        start,
      ),
    );
  }, [mark, power, from, rest]);

  return (
    <svg ref={svg} viewBox={`0 0 ${width} 64`} aria-hidden="true">
      {tint && (
        <defs>
          <clipPath id={clip}>
            <circle ref={eye} cx={home} cy="32" r="32" />
          </clipPath>
        </defs>
      )}
      <path ref={ink} d={resting} fill="currentColor" fillRule="evenodd" />
      {tint && (
        <path
          ref={glass}
          d={resting}
          clipPath={`url(#${clip})`}
          fill="var(--lens)"
          fillRule="evenodd"
          opacity="0"
        />
      )}
    </svg>
  );
}
