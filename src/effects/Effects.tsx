"use client";

import gsap from "gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { prefersMotion, whenMotionAllowed } from "@/lib/motion";
import { takePlace } from "@/lib/place";
import { getLenis, scrollToY, setLenis } from "@/lib/scroll";
import { trackFill } from "./fill";
import { restLips, trackLips } from "./lips";
import { trackPreview } from "./preview";
import { trackStrings } from "./strings";

function smoothScroll() {
  const lenis = new Lenis({ lerp: 0.11, gestureOrientation: "both" });
  const raf = (time: number) => lenis.raf(time * 1000);
  setLenis(lenis);
  gsap.ticker.add(raf);

  return () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
    setLenis(null);
  };
}

export function Effects() {
  const pathname = usePathname();

  useEffect(() => trackFill(), []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reload = () => window.location.reload();
    media.addEventListener("change", reload);
    return () => media.removeEventListener("change", reload);
  }, []);

  useEffect(() => {
    const restore = () => {
      const y = takePlace();
      if (y !== null) scrollToY(y, { immediate: true });
    };
    const timer = window.setTimeout(restore, 150);
    const reset = () => document.documentElement.removeAttribute("data-switching");
    window.addEventListener("pageshow", reset);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", reset);
    };
  }, []);

  useEffect(
    () =>
      whenMotionAllowed(() => {
        const stopScroll = smoothScroll();
        const stopStrings = trackStrings();
        const stopPreview = trackPreview();
        return () => {
          stopScroll();
          stopStrings();
          stopPreview();
        };
      }),
    [],
  );

  useEffect(() => {
    const lenis = getLenis();
    lenis?.resize();
    lenis?.scrollTo(window.scrollY, { immediate: true, force: true });

    if (!prefersMotion()) {
      restLips();
      window.addEventListener("resize", restLips);
      return () => window.removeEventListener("resize", restLips);
    }
    return trackLips();
  }, [pathname]);

  return null;
}
