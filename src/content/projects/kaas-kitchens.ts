import type { Project } from "../types";

export const kaas: Project = {
  slug: "kaas-kitchens",
  name: "KAAS Kitchens",
  year: "2025",
  group: "client",
  kind: { en: "Website for a kitchen maker", pl: "Strona producenta kuchni" },
  summary: {
    en: "A website for a furniture company in Kazakhstan that makes kitchens and wardrobes and has its own showrooms.",
    pl: "Strona firmy meblowej z Kazachstanu, która produkuje kuchnie i szafy oraz ma własne salony.",
  },
  role: { en: "Design and frontend", pl: "Projekt i frontend" },
  stack: "HTML, CSS, JavaScript",
  site: "https://oleksandr-vyshnevskyi.github.io/KAAS.github.io/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "brief",
    points: [
      {
        en: "Catalogue of kitchens and wardrobes with product pages",
        pl: "Katalog kuchni i szaf ze stronami produktów",
      },
      {
        en: "A slider that compares a room before and after",
        pl: "Suwak porównujący wnętrze przed i po",
      },
      {
        en: "Call-back form and a page with showrooms",
        pl: "Formularz oddzwonienia i strona z salonami",
      },
    ],
    shots: [
      { file: "screen-1.webp", width: 2880, height: 1620 },
      { file: "screen-2.webp", width: 2880, height: 1620 },
    ],
  },
};
