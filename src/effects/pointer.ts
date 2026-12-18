export function crossedHost(event: PointerEvent, selector: string) {
  if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return null;
  const host = event.target.closest<HTMLElement>(selector);
  const other = event.relatedTarget;
  if (!host || (other instanceof Node && host.contains(other))) return null;
  return host;
}
