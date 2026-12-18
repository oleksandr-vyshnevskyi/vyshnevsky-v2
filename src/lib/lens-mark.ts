import { clamp } from "./math";
import { createSpring } from "./spring";

type Point = readonly [number, number];

const RADIUS = 32;
const HEIGHT = 64;

function subdivide(corners: Point[], dx = 0, spacing = 1.6): Point[] {
  return corners.flatMap((from, i) => {
    const to = corners[(i + 1) % corners.length];
    const count = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / spacing);
    return Array.from({ length: count }, (_, k): Point => [
      from[0] + dx + ((to[0] - from[0]) * k) / count,
      from[1] + ((to[1] - from[1]) * k) / count,
    ]);
  });
}

const FOUR: Point[] = [
  [0, 39],
  [29, 0],
  [46, 0],
  [46, 39],
  [56, 39],
  [56, 51],
  [46, 51],
  [46, 64],
  [31, 64],
  [31, 51],
  [0, 51],
];
const FOUR_HOLE: Point[] = [
  [16, 39],
  [31, 18.5],
  [31, 39],
];
const VEE: Point[] = [
  [23, 2.6],
  [40, 2.6],
  [60, 43.86],
  [80, 2.6],
  [97, 2.6],
  [68.5, 61.4],
  [51.5, 61.4],
];

export const MARKS = {
  logo: { width: 97, home: 32, outlines: [subdivide(VEE)] },
  lost: {
    width: 190,
    home: 96,
    outlines: [0, 134].flatMap((dx) => [subdivide(FOUR, dx), subdivide(FOUR_HOLE, dx)]),
  },
};

export type MarkName = keyof typeof MARKS;

function refractedRadius(distance: number, power: number) {
  let r = distance;
  for (let i = 0; i < 7; i++) {
    r -= (r * (1 - power + power * r * r) - distance) / (1 - power + 3 * power * r * r);
  }
  return r;
}

export function markPath(name: MarkName, cx = MARKS[name].home, cy = RADIUS, power = 0) {
  let d = `M${(cx - RADIUS).toFixed(2)} ${cy.toFixed(2)}a32 32 0 1 0 64 0a32 32 0 1 0 -64 0Z`;
  for (const outline of MARKS[name].outlines) {
    const points = outline.map(([x, y]) => {
      const dx = x - cx;
      const dy = y - cy;
      const distance = Math.hypot(dx, dy) / RADIUS;
      if (!power || distance >= 1 || distance < 1e-4) return `${x.toFixed(2)} ${y.toFixed(2)}`;
      const scale = refractedRadius(distance, power) / distance;
      return `${(cx + dx * scale).toFixed(2)} ${(cy + dy * scale).toFixed(2)}`;
    });
    d += `M${points.join("L")}Z`;
  }
  return d;
}

export type MarkParts = {
  host: HTMLElement;
  svg: SVGSVGElement;
  ink: SVGPathElement;
  tint?: SVGPathElement | null;
  eye?: SVGCircleElement | null;
};

export type MarkIntro = { from: number; rest: "visible" | number };

export function animateMark(
  { host, svg, ink, tint, eye }: MarkParts,
  name: MarkName,
  power: number,
  intro?: MarkIntro,
) {
  const { width, home } = MARKS[name];
  const resting = markPath(name);
  const x = createSpring(85, 8.5, home);
  const y = createSpring(85, 8.5, RADIUS);
  const strength = createSpring(110, 19);
  const target = { x: home, y: RADIUS, strength: 0 };
  const listeners = new AbortController();
  let frame = 0;
  let previous = 0;
  let timer = 0;
  let watcher: IntersectionObserver | null = null;

  const draw = () => {
    const a = clamp(strength.value, 0, 1);
    const d = markPath(name, x.value, y.value, power * a);
    ink.setAttribute("d", d);
    if (tint) {
      tint.setAttribute("d", d);
      tint.setAttribute("opacity", a.toFixed(3));
    }
    eye?.setAttribute("cx", String(x.value));
    eye?.setAttribute("cy", String(y.value));
  };

  const settle = () => {
    ink.setAttribute("d", resting);
    tint?.setAttribute("opacity", "0");
  };

  const settled = () =>
    Math.abs(x.value - target.x) + Math.abs(y.value - target.y) < 0.04 &&
    Math.abs(x.velocity) + Math.abs(y.velocity) < 0.04 &&
    Math.abs(strength.value - target.strength) + Math.abs(strength.velocity) < 0.004;

  const tick = (now: number) => {
    const dt = clamp((now - previous) / 1000, 0.001, 0.04);
    previous = now;
    x.step(target.x, dt);
    y.step(target.y, dt);
    strength.step(target.strength, dt);
    if (settled()) {
      frame = 0;
      if (target.strength) draw();
      else settle();
      return;
    }
    draw();
    frame = requestAnimationFrame(tick);
  };

  const wake = () => {
    if (frame) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const follow = (event: PointerEvent) => {
    const box = svg.getBoundingClientRect();
    const scale = width / box.width;
    target.x = clamp((event.clientX - box.left) * scale, 8, width - 8);
    target.y = clamp((event.clientY - box.top) * scale, 12, HEIGHT - 12);
    target.strength = 1;
    wake();
  };

  const rest = () => {
    target.x = home;
    target.y = RADIUS;
    target.strength = 0;
    wake();
  };

  const options = { signal: listeners.signal };
  host.addEventListener("pointermove", follow, options);
  host.addEventListener("pointerdown", follow, options);
  host.addEventListener("pointerleave", rest, options);
  host.addEventListener("pointercancel", rest, options);
  host.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerType !== "mouse") rest();
    },
    options,
  );

  if (intro) {
    x.value = target.x = intro.from;
    strength.value = target.strength = 1;
    draw();
    if (intro.rest === "visible") {
      watcher = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          watcher?.disconnect();
          timer = window.setTimeout(rest, 250);
        },
        { threshold: 0.6 },
      );
      watcher.observe(host);
    } else {
      timer = window.setTimeout(rest, intro.rest);
    }
  }

  return () => {
    watcher?.disconnect();
    window.clearTimeout(timer);
    listeners.abort();
    cancelAnimationFrame(frame);
    settle();
  };
}
