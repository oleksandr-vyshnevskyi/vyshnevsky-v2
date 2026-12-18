import gsap from "gsap";
import { clamp, mix } from "@/lib/math";
import { createSpring, type Spring } from "@/lib/spring";

const DEPTH = 200;

type Lip = { svg: SVGSVGElement; path: SVGPathElement; rise: boolean; spring: Spring };

const shape = (svg: SVGSVGElement, bulge: number) => {
  const width = svg.clientWidth;
  return `M0 ${DEPTH + 1}V${DEPTH}Q${width / 2} ${DEPTH - bulge * 2} ${width} ${DEPTH}V${DEPTH + 1}Z`;
};

const collect = (): Lip[] =>
  [...document.querySelectorAll<SVGSVGElement>("svg[data-lip]")].flatMap((svg) => {
    const path = svg.querySelector("path");
    if (!path) return [];
    return [{ svg, path, rise: svg.dataset.lip === "rise", spring: createSpring(110, 10) }];
  });

export function restLips() {
  collect().forEach(({ svg, path, rise }) => path.setAttribute("d", shape(svg, rise ? 0 : 24)));
}

export function trackLips() {
  const lips = collect();
  let lastY = window.scrollY;
  let speed = 0;

  const tick = (_time: number, delta: number) => {
    const dt = clamp(delta / 1000, 0.001, 0.05);
    const height = window.innerHeight;
    const y = window.scrollY;
    speed = mix(speed, (y - lastY) / dt, 1 - Math.exp(-dt * 14));
    lastY = y;

    lips.forEach(({ svg, path, rise, spring }) => {
      const parent = svg.parentElement;
      if (!parent) return;
      const top = parent.getBoundingClientRect().top;
      if (top < -50 || top > height + 220) return;
      const target = rise
        ? clamp(((height - top) / height) * 1.6, 0, 1) * 38 +
          clamp(speed * 0.03, -30, 55) * clamp((height - top) / 120, 0, 1)
        : clamp(top / height, 0, 1) * 34 + clamp(speed * 0.03, -50, 62);
      path.setAttribute("d", shape(svg, spring.step(target, dt)));
    });
  };

  gsap.ticker.add(tick);
  return () => gsap.ticker.remove(tick);
}
