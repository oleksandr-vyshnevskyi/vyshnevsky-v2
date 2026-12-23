import type { Project } from "../types";

export const karma: Project = {
  slug: "karma-hair-transplant",
  name: "Karma Hair",
  year: "2023",
  group: "client",
  kind: { en: "Landing page for a clinic", pl: "Landing kliniki" },
  summary: {
    en: "A page in German for a hair clinic in Munich.",
    pl: "Niemieckojęzyczna strona kliniki włosów w Monachium.",
  },
  role: { en: "Design and frontend", pl: "Projekt i frontend" },
  stack: "HTML, CSS, JavaScript",
  site: "https://oleksandr-vyshnevskyi.github.io/karma-hair.github.io/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "brief",
    points: [
      { en: "Before and after comparison", pl: "Porównanie przed i po" },
      {
        en: "Team, prices and questions on one page",
        pl: "Zespół, ceny i pytania na jednej stronie",
      },
      { en: "Request for a free consultation", pl: "Prośba o bezpłatną konsultację" },
    ],
    shots: [
      { file: "screen-1.webp", width: 2880, height: 1620 },
      { file: "screen-2.webp", width: 2880, height: 1620 },
    ],
  },
};
