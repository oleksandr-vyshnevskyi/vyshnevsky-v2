import type { Project } from "../types";

export const finsweet: Project = {
  slug: "finsweet",
  name: "Finsweet",
  year: "2023",
  group: "concept",
  kind: { en: "Website for an environmental NGO", pl: "Strona organizacji ekologicznej" },
  summary: {
    en: "A multi-page concept site for an environmental non-profit: projects, donations, news and events.",
    pl: "Wielostronicowa koncepcyjna strona organizacji ekologicznej: projekty, darowizny, aktualności i wydarzenia.",
  },
  role: { en: "Frontend", pl: "Frontend" },
  stack: "HTML, CSS, JavaScript",
  site: "https://oleksandr-vyshnevskyi.github.io/finsweetwebsiteoleksandr.github.io/home.html",
  cover: { file: "cover.webp", width: 1920, height: 1080 },
  content: {
    type: "brief",
    points: [
      {
        en: "Six pages, from the home page to events",
        pl: "Sześć stron, od głównej po wydarzenia",
      },
      { en: "Chart of how donations are spent", pl: "Wykres wydatków z darowizn" },
      { en: "Project and news grids", pl: "Siatki projektów i aktualności" },
    ],
    shots: [
      { file: "screen-1.webp", width: 1920, height: 1080 },
      { file: "screen-2.webp", width: 1920, height: 1080 },
    ],
  },
};
