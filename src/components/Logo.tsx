"use client";

import { useEffect, useRef } from "react";
import { animateLogo, LOGO_HEIGHT, LOGO_PATH, LOGO_WIDTH } from "@/lib/logo";
import { whenMotionAllowed } from "@/lib/motion";

export function Logo() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const image = svg.current;
    const shape = path.current;
    const host = image?.parentElement;
    if (!image || !shape || !host) return;
    return whenMotionAllowed(() => animateLogo(host, image, shape));
  }, []);

  return (
    <svg ref={svg} viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`} aria-hidden="true">
      <path ref={path} d={LOGO_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
