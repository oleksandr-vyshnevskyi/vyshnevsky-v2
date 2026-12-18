const KEY = "ov-place";

type Place = { path: string; section: number; offset: number };

const sections = () => [...document.querySelectorAll<HTMLElement>("main > *")];

export function rememberPlace(path: string) {
  const blocks = sections();
  const index = blocks.findLastIndex((block) => block.getBoundingClientRect().top <= 1);
  if (index < 0) return;
  const box = blocks[index].getBoundingClientRect();
  const place: Place = { path, section: index, offset: -box.top / Math.max(1, box.height) };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(place));
  } catch {}
}

export function takePlace() {
  try {
    const saved = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!saved) return null;
    const place = JSON.parse(saved) as Place;
    if (place.path !== window.location.pathname) return null;
    const block = sections()[place.section];
    if (!block) return null;
    return block.getBoundingClientRect().top + window.scrollY + place.offset * block.offsetHeight;
  } catch {
    return null;
  }
}
