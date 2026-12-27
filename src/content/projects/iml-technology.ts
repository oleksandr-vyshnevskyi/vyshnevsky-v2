import type { Project } from "../types";

export const iml: Project = {
  slug: "iml-technology",
  name: "IML Technology",
  year: "2023",
  group: "client",
  kind: { en: "Landing page for industrial automation", pl: "Landing automatyki przemysłowej" },
  summary: {
    en: "A landing page for MATSIM robots that place labels inside the mould while plastic parts are being made.",
    pl: "Landing robotów MATSIM, które umieszczają etykiety w formie podczas produkcji elementów z tworzyw.",
  },
  role: { en: "Design and frontend", pl: "Projekt i frontend" },
  stack: "HTML, SCSS, JavaScript",
  tools: "HTML, SCSS, JavaScript, Gulp",
  site: "https://oleksandr-vyshnevskyi.github.io/IMLwebsite.github.io/",
  cover: { file: "cover.webp", width: 1920, height: 1080 },
  review: "matsim",
  content: {
    type: "brief",
    points: [
      {
        en: "Sections on direct drives and modular design",
        pl: "Sekcje o napędach bezpośrednich i budowie modułowej",
      },
      { en: "Animated key figures", pl: "Animowane kluczowe liczby" },
      {
        en: "Contact block with the engineers' phone numbers and a map",
        pl: "Blok kontaktowy z numerami inżynierów i mapą",
      },
    ],
    shots: [
      { file: "screen-1.webp", width: 1920, height: 1080 },
      { file: "screen-2.webp", width: 1920, height: 1080 },
    ],
  },
};
