import { clamp } from "@/lib/math";
import { createSpring, type Spring } from "@/lib/spring";
import { crossedHost } from "./pointer";

const SVG = "http://www.w3.org/2000/svg";
const HOSTS = "[data-string]";

type Cord = {
  svg: SVGSVGElement;
  path: SVGPathElement;
  bend: Spring;
  target: number;
  x: number;
  hovered: boolean;
  previous: number;
};

const isLink = (host: HTMLElement) => host.dataset.string === "link";

export function trackStrings() {
  const cords = new Map<HTMLElement, Cord>();
  const listeners = new AbortController();

  const release = (host: HTMLElement, cord: Cord) => {
    cord.svg.remove();
    host.removeAttribute("data-plucked");
    cords.delete(host);
  };

  const draw = (host: HTMLElement, cord: Cord, now: number) => {
    if (cords.get(host) !== cord) return;
    const dt = clamp((now - cord.previous) / 1000, 0.001, 0.04);
    const width = cord.svg.clientWidth;
    const peak = clamp(cord.x, width * 0.12, width * 0.88);
    cord.previous = now;
    cord.bend.step(cord.target, dt);
    cord.path.setAttribute(
      "d",
      `M0 0Q${peak.toFixed(1)} ${(cord.bend.value * 2).toFixed(2)} ${width} 0`,
    );

    const moving = Math.abs(cord.bend.value) + Math.abs(cord.bend.velocity) * 0.02 > 0.08;
    if (host.isConnected && (cord.hovered || moving)) {
      requestAnimationFrame((time) => draw(host, cord, time));
    } else {
      release(host, cord);
    }
  };

  const create = (host: HTMLElement) => {
    const svg = document.createElementNS(SVG, "svg");
    const path = document.createElementNS(SVG, "path");
    svg.setAttribute("class", "string");
    svg.setAttribute("aria-hidden", "true");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", isLink(host) ? "1.2" : "1.5");
    svg.append(path);
    host.append(svg);
    host.setAttribute("data-plucked", "");

    const cord: Cord = {
      svg,
      path,
      bend: isLink(host) ? createSpring(520, 9) : createSpring(380, 8),
      target: 0,
      x: 0,
      hovered: true,
      previous: performance.now(),
    };
    cords.set(host, cord);
    requestAnimationFrame((time) => draw(host, cord, time));
    return cord;
  };

  const locate = (event: PointerEvent, host: HTMLElement, cord: Cord) => {
    const box = host.getBoundingClientRect();
    const top = isLink(host) ? cord.svg.getBoundingClientRect().top : box.top;
    cord.x = event.clientX - box.left;
    return event.clientY - top;
  };

  const enter = (event: PointerEvent) => {
    const host = crossedHost(event, HOSTS);
    if (!host) return;
    const cord = cords.get(host) ?? create(host);
    const y = locate(event, host, cord);
    cord.hovered = true;
    if (isLink(host)) cord.bend.velocity += 190;
    else cord.bend.velocity += y < 20 ? 320 : -240;
  };

  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
    const host = event.target.closest<HTMLElement>(HOSTS);
    const cord = host && cords.get(host);
    if (!cord) return;
    const y = locate(event, host, cord);
    if (isLink(host)) cord.target = y > -4 && y < 18 ? clamp(y * 0.6, 0, 8) : 0;
    else cord.target = y < 24 ? clamp(y * 0.7, 0, 15) : 0;
  };

  const leave = (event: PointerEvent) => {
    const host = crossedHost(event, HOSTS);
    const cord = host && cords.get(host);
    if (!cord) return;
    cord.hovered = false;
    cord.target = 0;
  };

  document.addEventListener("pointerover", enter, { signal: listeners.signal });
  document.addEventListener("pointermove", move, { signal: listeners.signal });
  document.addEventListener("pointerout", leave, { signal: listeners.signal });

  return () => {
    listeners.abort();
    cords.forEach((cord, host) => release(host, cord));
  };
}
