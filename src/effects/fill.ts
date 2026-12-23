import { crossedHost } from "./pointer";

const HOLD = 420;

const aim = (host: HTMLElement, event: PointerEvent) => {
  const box = host.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
  host.style.setProperty("--x", `${x}px`);
  host.style.setProperty("--y", `${y}px`);
  host.style.setProperty("--d", `${Math.ceil(reach * 2 + 2)}px`);
};

export function trackFill() {
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let pressed: { host: HTMLElement; since: number; timer: number } | null = null;

  const place = (event: PointerEvent) => {
    const host = crossedHost(event, "[data-fill]");
    if (host) aim(host, event);
  };

  const release = (wait: boolean) => {
    if (!pressed) return;
    const current = pressed;
    window.clearTimeout(current.timer);
    const left = wait ? Math.max(0, HOLD - (performance.now() - current.since)) : 0;
    current.timer = window.setTimeout(() => {
      current.host.removeAttribute("data-pressed");
      if (pressed === current) pressed = null;
    }, left);
  };

  const press = (event: PointerEvent) => {
    if (event.pointerType === "mouse" || !(event.target instanceof Element)) return;
    const host = event.target.closest<HTMLElement>("[data-fill]");
    if (!host) return;
    if (pressed) {
      window.clearTimeout(pressed.timer);
      pressed.host.removeAttribute("data-pressed");
    }
    aim(host, event);
    host.setAttribute("data-pressed", "");
    pressed = { host, since: performance.now(), timer: 0 };
  };

  document.addEventListener("pointerover", place, options);
  document.addEventListener("pointerout", place, options);
  document.addEventListener("pointerdown", press, options);
  document.addEventListener("pointerup", () => release(true), options);
  document.addEventListener("pointercancel", () => release(false), options);
  return () => {
    listeners.abort();
    if (pressed) {
      window.clearTimeout(pressed.timer);
      pressed.host.removeAttribute("data-pressed");
    }
  };
}
