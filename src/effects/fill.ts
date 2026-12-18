import { crossedHost } from "./pointer";

export function trackFill() {
  const listeners = new AbortController();

  const place = (event: PointerEvent) => {
    const host = crossedHost(event, "[data-fill]");
    if (!host) return;
    const box = host.getBoundingClientRect();
    host.style.setProperty("--x", `${event.clientX - box.left}px`);
    host.style.setProperty("--y", `${event.clientY - box.top}px`);
  };

  document.addEventListener("pointerover", place, { signal: listeners.signal });
  document.addEventListener("pointerout", place, { signal: listeners.signal });
  return () => listeners.abort();
}
