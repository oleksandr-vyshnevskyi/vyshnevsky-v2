import type Lenis from "lenis";
import { prefersMotion } from "./motion";

let active: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  active = lenis;
};

export const getLenis = () => active;

export function scrollToTarget(target: HTMLElement | 0) {
  if (active) {
    active.scrollTo(target, { duration: 1.2 });
    return;
  }
  const top = target ? target.getBoundingClientRect().top + window.scrollY : 0;
  window.scrollTo({ top, behavior: prefersMotion() ? "smooth" : "auto" });
}
