import type { Project } from "../types";

export const ski: Project = {
  slug: "skicarv",
  name: "SkiCarv",
  year: "2023",
  group: "client",
  kind: { en: "Ski school booking page", pl: "Strona zapisów do szkoły narciarskiej" },
  summary: {
    en: "A page where people sign up for ski lessons and rent equipment.",
    pl: "Strona, na której można zapisać się na lekcje narciarstwa i wypożyczyć sprzęt.",
  },
  role: { en: "Frontend for Dreamer Studio", pl: "Frontend dla Dreamer Studio" },
  stack: "HTML, CSS, JavaScript",
  site: "https://oleksandr-vyshnevskyi.github.io/Ski-Carv.github.io/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "brief",
    points: [
      { en: "Choice of lesson and slope", pl: "Wybór lekcji i stoku" },
      {
        en: "Counter of adults and children with equipment for each",
        pl: "Licznik dorosłych i dzieci ze sprzętem dla każdego",
      },
      { en: "Rental price worked out on the spot", pl: "Cena wypożyczenia liczona na bieżąco" },
    ],
    shots: [
      { file: "screen-1.webp", width: 2880, height: 1620 },
      { file: "screen-2.webp", width: 2880, height: 1620 },
    ],
  },
};
