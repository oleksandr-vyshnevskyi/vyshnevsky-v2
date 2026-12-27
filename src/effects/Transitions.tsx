"use client";

import gsap from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { prefersMotion } from "@/lib/motion";
import { createPortal, type Point } from "@/webgl/portal";
import { snapshot } from "@/webgl/snapshot";
import { supportsWebGL2 } from "@/webgl/gl";
import styles from "./Transitions.module.css";

const ARRIVAL_LIMIT = 3000;
const IMAGE_WAIT = 400;
const LIP_DEPTH = 200;
const CURRENT = "ov-current";
export const PREVIOUS = "ov-previous";

type Kind = "portal" | "sheet";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const tween = (duration: number, ease: string, update: (value: number) => void) =>
  new Promise<void>((resolve) => {
    const state = { value: 0 };
    gsap.to(state, {
      value: 1,
      duration,
      ease,
      onUpdate: () => update(state.value),
      onComplete: () => resolve(),
    });
  });

function imagesNearTop(limit: number) {
  const pending = [...document.querySelectorAll<HTMLImageElement>("main img")]
    .filter(
      (image) =>
        image.getBoundingClientRect().top < document.documentElement.clientHeight &&
        !image.complete,
    )
    .map((image) => image.decode().catch(() => {}));
  return Promise.race([Promise.all(pending), wait(limit)]);
}

function plainClick(event: MouseEvent) {
  return event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
}

export function Transitions() {
  const router = useRouter();
  const pathname = usePathname();
  const portal = useRef<HTMLCanvasElement>(null);
  const backdrop = useRef<HTMLCanvasElement>(null);
  const arrival = useRef<{ path: string; done: () => void } | null>(null);

  useEffect(() => {
    const previous = sessionStorage.getItem(CURRENT);
    try {
      if (previous && previous !== pathname) sessionStorage.setItem(PREVIOUS, previous);
      sessionStorage.setItem(CURRENT, pathname);
    } catch {}
  }, [pathname]);

  useEffect(() => {
    const waiting = arrival.current;
    if (!waiting || waiting.path !== pathname) return;
    arrival.current = null;
    requestAnimationFrame(() => requestAnimationFrame(waiting.done));
  }, [pathname]);

  useEffect(() => {
    const lens = portal.current;
    const behind = backdrop.current;
    if (!lens || !behind) return;
    let open: ReturnType<typeof createPortal> | undefined;
    let busy = false;

    const arrive = (path: string) =>
      Promise.race([
        new Promise<void>((done) => {
          arrival.current = { path, done };
          router.push(path);
        }),
        wait(ARRIVAL_LIMIT),
      ]);

    const throughPortal = async (path: string, at: Point, glass: number, duration: number) => {
      open ??= createPortal(lens) ?? undefined;
      if (!open) return false;
      const pose = open(
        snapshot([document.querySelector("main")!, document.querySelector("header")!]),
        at,
        glass,
      );
      pose(0);
      lens.hidden = false;
      await arrive(path);
      await imagesNearTop(IMAGE_WAIT);
      await tween(duration, "none", pose);
      lens.hidden = true;
      return true;
    };

    const fadeThrough = async (path: string) => {
      const root = document.documentElement;
      root.setAttribute("data-switching", "");
      await wait(170);
      await arrive(path);
      await imagesNearTop(IMAGE_WAIT);
      root.removeAttribute("data-switching");
      return true;
    };

    const riseSheet = async (path: string) => {
      const main = document.querySelector<HTMLElement>("main");
      const pen = behind.getContext("2d");
      if (!main || !pen) return false;
      const picture = snapshot([main, document.querySelector("header")!]);
      behind.width = picture.width;
      behind.height = picture.height;
      pen.drawImage(picture, 0, 0);
      behind.hidden = false;
      behind.dataset.cover = "";
      await arrive(path);
      await imagesNearTop(IMAGE_WAIT);

      const lip = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      const curve = document.createElementNS("http://www.w3.org/2000/svg", "path");
      lip.setAttribute("class", styles.lip);
      lip.setAttribute("aria-hidden", "true");
      curve.setAttribute("fill", "var(--light)");
      lip.append(curve);
      main.prepend(lip);
      main.classList.add(styles.rising);
      delete behind.dataset.cover;

      await tween(0.95, "power4.inOut", (k) => {
        const width = lip.clientWidth;
        main.style.transform =
          k >= 1 ? "" : `translateY(${(1 - k) * (document.documentElement.clientHeight + 200)}px)`;
        behind.style.filter = `brightness(${1 - k * 0.75})`;
        curve.setAttribute(
          "d",
          `M0 ${LIP_DEPTH + 1}V${LIP_DEPTH}Q${width / 2} ${LIP_DEPTH - Math.sin(Math.PI * k) * 160} ${width} ${LIP_DEPTH}V${LIP_DEPTH + 1}Z`,
        );
      });
      lip.remove();
      main.classList.remove(styles.rising);
      main.style.transform = "";
      behind.style.filter = "";
      behind.hidden = true;
      return true;
    };

    const onClick = async (event: MouseEvent) => {
      if (!plainClick(event) || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-transition]");
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname)
        return;
      event.preventDefault();
      if (busy) return;
      busy = true;
      document.documentElement.setAttribute("data-moving", "");
      const box = link.getBoundingClientRect();
      const at = event.detail
        ? { x: event.clientX, y: event.clientY }
        : { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      const kind = link.dataset.transition as Kind;
      const path = url.pathname + url.search + url.hash;
      try {
        const done =
          !prefersMotion() || !supportsWebGL2()
            ? await fadeThrough(path)
            : kind === "sheet"
              ? await riseSheet(path)
              : await throughPortal(
                  path,
                  at,
                  link.dataset.glass === "0" ? 0 : 1,
                  Number(link.dataset.duration) || 1.3,
                );
        if (!done) router.push(path);
      } finally {
        document.documentElement.removeAttribute("data-switching");
        lens.hidden = true;
        behind.hidden = true;
        busy = false;
        document.documentElement.removeAttribute("data-moving");
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <>
      <canvas ref={backdrop} className={styles.backdrop} aria-hidden="true" hidden />
      <canvas ref={portal} className={styles.portal} aria-hidden="true" hidden />
    </>
  );
}
