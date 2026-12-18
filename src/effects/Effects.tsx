"use client";

import gsap from "gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { whenMotionAllowed } from "@/lib/motion";
import { getLenis, setLenis } from "@/lib/scroll";
import { trackFill } from "./fill";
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

  useEffect(
    () =>
      whenMotionAllowed(() => {
        const stopScroll = smoothScroll();
        const stopStrings = trackStrings();
        return () => {
          stopScroll();
          stopStrings();
        };
      }),
    [],
  );

  useEffect(() => {
    const lenis = getLenis();
    lenis?.resize();
    lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
