import type { Project } from "../types";

export const matrix: Project = {
  slug: "matrix-technology",
  name: "Matrix Technology",
  year: "2023",
  group: "client",
  kind: { en: "Product website", pl: "Strona produktowa" },
  summary: {
    en: "A website for a Polish maker of VR and 5D attraction capsules for shopping centres, with a product catalogue.",
    pl: "Strona polskiego producenta kapsuł VR i 5D dla centrów handlowych, z katalogiem produktów.",
  },
  role: { en: "Frontend for Dreamer Studio", pl: "Frontend dla Dreamer Studio" },
  stack: "HTML, CSS, JavaScript",
  site: "http://matrix.dreamerstudio.pl/",
  cover: { file: "cover.webp", width: 1920, height: 1080 },
  content: {
    type: "brief",
    points: [
      { en: "Video hero", pl: "Hero z wideo" },
      { en: "Product catalogue", pl: "Katalog produktów" },
      { en: "Map of locations and a contact page", pl: "Mapa lokalizacji i strona kontaktowa" },
    ],
    shots: [
      { file: "screen-1.webp", width: 1920, height: 1080 },
      { file: "screen-2.webp", width: 1920, height: 1080 },
    ],
  },
};
