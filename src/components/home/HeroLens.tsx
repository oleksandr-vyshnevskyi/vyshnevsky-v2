"use client";

import { useEffect, useRef } from "react";
import { prefersMotion } from "@/lib/motion";
import { supportsWebGL2 } from "@/webgl/gl";
import { createHeroLens } from "@/webgl/hero-lens";

const GIVE_UP = 4000;

export function HeroLens({ colour, className }: { colour: string; className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const element = canvas.current;
    const hero = element?.parentElement;
    const photo = hero?.querySelector("img");
    const names = [...(hero?.querySelectorAll<HTMLElement>("h1 span") ?? [])];
    const showPlain = () => root.removeAttribute("data-gl");

    if (!element || !hero || !photo || names.length !== 2 || !supportsWebGL2()) {
      showPlain();
      return;
    }

    let lens: ReturnType<typeof createHeroLens> = null;
    try {
      lens = createHeroLens({
        hero,
        canvas: element,
        photo,
        names,
        colour,
        still: !prefersMotion(),
      });
    } catch {
      lens = null;
    }
    if (!lens) {
      showPlain();
      return;
    }
    root.setAttribute("data-gl", "");
    const fallback = window.setTimeout(showPlain, GIVE_UP);
    lens.ready.then(() => window.clearTimeout(fallback)).catch(showPlain);

    return () => {
      window.clearTimeout(fallback);
      lens?.destroy();
    };
  }, [colour]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
