import type { Project } from "../types";

export const opony: Project = {
  slug: "oponyplus",
  name: "OponyPlus",
  year: "2026",
  group: "concept",
  kind: { en: "Website for a tyre shop", pl: "Strona serwisu opon" },
  summary: {
    en: "A concept site for a tyre shop in Warsaw: a price calculator, live opening hours and an assistant demo, in Polish, Ukrainian and English.",
    pl: "Koncepcyjna strona serwisu opon w Warszawie: kalkulator ceny, godziny otwarcia na żywo i demo asystenta, po polsku, ukraińsku i angielsku.",
  },
  role: { en: "Design and development", pl: "Projekt i wdrożenie" },
  stack: "Next.js, TypeScript, Tailwind CSS, GSAP",
  tools: "Next.js, TypeScript, Tailwind CSS, next-intl, GSAP, Lenis, Vitest, GitHub Actions",
  site: "https://oponyplus.vercel.app/",
  code: "https://github.com/oleksandr-vyshnevskyi/oponyplus",
  cover: { file: "cover.webp", width: 1920, height: 1080 },
  content: {
    type: "brief",
    points: [
      {
        en: "Price calculator with a receipt: total price and work time",
        pl: "Kalkulator ceny z paragonem: suma i czas pracy",
      },
      {
        en: "Open or closed status in Warsaw time, with seasonal hours",
        pl: "Status otwarte lub zamknięte według czasu warszawskiego, z godzinami sezonowymi",
      },
      {
        en: "One pricing module feeds the calculator, the service list and the assistant",
        pl: "Jeden moduł cen zasila kalkulator, listę usług i asystenta",
      },
      {
        en: "Unit tests for prices and opening hours, CI on every push",
        pl: "Testy jednostkowe cen i godzin otwarcia, CI przy każdym pushu",
      },
    ],
    shots: [
      { file: "screen-1.webp", width: 1920, height: 1080 },
      { file: "screen-2.webp", width: 1920, height: 1080 },
    ],
  },
};
