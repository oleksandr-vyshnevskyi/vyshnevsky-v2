import gsap from "gsap";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export const prefersMotion = () => window.matchMedia(MOTION_OK).matches;

export function whenMotionAllowed(setup: () => () => void) {
  const media = gsap.matchMedia();
  media.add(MOTION_OK, setup);
  return () => media.revert();
}
