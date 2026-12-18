import { clamp } from "./math";
import { createSpring } from "./spring";

type Point = readonly [number, number];

export const LOGO_WIDTH = 97;
export const LOGO_HEIGHT = 64;
export const LOGO_PATH =
  "M0 32a32 32 0 1 0 64 0a32 32 0 1 0 -64 0ZM23 2.6H40L60 43.86L80 2.6H97L68.5 61.4H51.5Z";

const RADIUS = 32;
const HOME_X = 32;
const HOME_Y = 32;

const LETTER_V: Point[] = [
  [23, 2.6],
  [40, 2.6],
  [60, 43.86],
  [80, 2.6],
  [97, 2.6],
  [68.5, 61.4],
  [51.5, 61.4],
];

function subdivide(corners: Point[], spacing = 1.6): Point[] {
  return corners.flatMap((from, i) => {
    const to = corners[(i + 1) % corners.length];
    const count = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / spacing);
    return Array.from({ length: count }, (_, k): Point => [
      from[0] + ((to[0] - from[0]) * k) / count,
      from[1] + ((to[1] - from[1]) * k) / count,
    ]);
  });
}

const OUTLINE = subdivide(LETTER_V);

function refractedRadius(distance: number, power: number) {
  let r = distance;
  for (let i = 0; i < 7; i++) {
    r -= (r * (1 - power + power * r * r) - distance) / (1 - power + 3 * power * r * r);
  }
  return r;
}

function lensPath(cx: number, cy: number, power: number) {
  const letter = OUTLINE.map(([x, y]) => {
    const dx = x - cx;
    const dy = y - cy;
    const distance = Math.hypot(dx, dy) / RADIUS;
    if (!power || distance >= 1 || distance < 1e-4) return `${x.toFixed(2)} ${y.toFixed(2)}`;
    const scale = refractedRadius(distance, power) / distance;
    return `${(cx + dx * scale).toFixed(2)} ${(cy + dy * scale).toFixed(2)}`;
  });
  const left = (cx - RADIUS).toFixed(2);
  return `M${left} ${cy.toFixed(2)}a32 32 0 1 0 64 0a32 32 0 1 0 -64 0ZM${letter.join("L")}Z`;
}

export function animateLogo(
  host: HTMLElement,
  svg: SVGSVGElement,
  path: SVGPathElement,
  power = 0.5,
  introFrom?: number,
) {
  const x = createSpring(85, 8.5, HOME_X);
  const y = createSpring(85, 8.5, HOME_Y);
  const strength = createSpring(110, 19);
  const target = { x: HOME_X, y: HOME_Y, strength: 0 };
  const listeners = new AbortController();
  let frame = 0;
  let previous = 0;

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
      if (!target.strength) path.setAttribute("d", LOGO_PATH);
      return;
    }
    path.setAttribute("d", lensPath(x.value, y.value, power * clamp(strength.value, 0, 1)));
    frame = requestAnimationFrame(tick);
  };

  const wake = () => {
    if (frame) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const follow = (event: PointerEvent) => {
    const box = svg.getBoundingClientRect();
    const scale = LOGO_WIDTH / box.width;
    target.x = clamp((event.clientX - box.left) * scale, 8, LOGO_WIDTH - 8);
    target.y = clamp((event.clientY - box.top) * scale, 12, 52);
    target.strength = 1;
    wake();
  };

  const rest = () => {
    target.x = HOME_X;
    target.y = HOME_Y;
    target.strength = 0;
    wake();
  };

  const restAfterTouch = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") rest();
  };

  const options = { signal: listeners.signal };
  host.addEventListener("pointermove", follow, options);
  host.addEventListener("pointerdown", follow, options);
  host.addEventListener("pointerup", restAfterTouch, options);
  host.addEventListener("pointerleave", rest, options);
  host.addEventListener("pointercancel", rest, options);

  let introTimer = 0;
  let watcher: IntersectionObserver | null = null;
  if (introFrom !== undefined) {
    x.value = target.x = introFrom;
    strength.value = target.strength = 1;
    path.setAttribute("d", lensPath(x.value, y.value, power));
    watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        watcher?.disconnect();
        introTimer = window.setTimeout(rest, 250);
      },
      { threshold: 0.6 },
    );
    watcher.observe(host);
  }

  return () => {
    watcher?.disconnect();
    window.clearTimeout(introTimer);
    listeners.abort();
    cancelAnimationFrame(frame);
    path.setAttribute("d", LOGO_PATH);
  };
}
