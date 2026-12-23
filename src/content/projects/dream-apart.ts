import type { Project } from "../types";

export const dream: Project = {
  slug: "dream-apart",
  name: "Dream Apart",
  year: "2023",
  group: "client",
  kind: { en: "Apartment booking interface", pl: "Interfejs rezerwacji apartamentów" },
  summary: {
    en: "An interface for booking holiday apartments in the Polish mountains.",
    pl: "Interfejs do rezerwacji apartamentów wakacyjnych w polskich górach.",
  },
  role: { en: "Frontend for Dreamer Studio", pl: "Frontend dla Dreamer Studio" },
  stack: "HTML, CSS, JavaScript",
  site: "https://oleksandr-vyshnevskyi.github.io/DreamApart/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "brief",
    points: [
      {
        en: "Search by place, dates and number of guests",
        pl: "Wyszukiwanie po miejscu, terminie i liczbie osób",
      },
      { en: "Filters for price, rooms and amenities", pl: "Filtry ceny, pokoi i udogodnień" },
      { en: "Apartment page with a gallery", pl: "Strona apartamentu z galerią" },
    ],
    shots: [
      { file: "screen-1.webp", width: 2880, height: 1620 },
      { file: "screen-2.webp", width: 2880, height: 1620 },
    ],
  },
};
