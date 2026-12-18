import { crossedHost } from "./pointer";

export function trackFill() {
  const listeners = new AbortController();

  const place = (event: PointerEvent) => {
    const host = crossedHost(event, "[data-fill]");
    if (!host) return;
    const box = host.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
    host.style.setProperty("--x", `${x}px`);
    host.style.setProperty("--y", `${y}px`);
    host.style.setProperty("--d", `${Math.ceil(reach * 2 + 2)}px`);
  };

  document.addEventListener("pointerover", place, { signal: listeners.signal });
  document.addEventListener("pointerout", place, { signal: listeners.signal });
  return () => listeners.abort();
}
