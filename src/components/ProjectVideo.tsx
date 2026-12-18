"use client";

import { useEffect, useRef } from "react";
import { prefersMotion } from "@/lib/motion";

type ProjectVideoProps = {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  className?: string;
};

export function ProjectVideo({ src, poster, label, width, height, className }: ProjectVideoProps) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element || !prefersMotion()) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => {});
      else element.pause();
    });
    watcher.observe(element);
    return () => watcher.disconnect();
  }, []);

  return (
    <video
      ref={video}
      className={className}
      src={src}
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}
