import type Lenis from "lenis";
import { prefersMotion } from "./motion";

let active: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  active = lenis;
};

export const getLenis = () => active;

type ScrollOptions = { duration?: number; immediate?: boolean };

export function scrollToY(y: number, { duration = 1.2, immediate = false }: ScrollOptions = {}) {
  if (active) {
    active.scrollTo(y, { duration, immediate, force: true });
    return;
  }
  window.scrollTo({ top: y, behavior: immediate || !prefersMotion() ? "auto" : "smooth" });
}

export function scrollToTarget(target: HTMLElement | 0) {
  const y = target ? target.getBoundingClientRect().top + window.scrollY : 0;
  scrollToY(y);
}
