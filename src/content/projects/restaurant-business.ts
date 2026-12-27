import type { Project } from "../types";

export const restaurant: Project = {
  slug: "restaurant-business",
  name: "Restaurant Business",
  year: "2023",
  group: "concept",
  kind: { en: "Restaurant landing page", pl: "Landing restauracji" },
  summary: {
    en: "A concept landing page for a restaurant, in Russian: the story, a dish gallery, the menu and table booking.",
    pl: "Koncepcyjny landing restauracji po rosyjsku: historia, galeria dań, menu i rezerwacja stolika.",
  },
  role: { en: "Frontend", pl: "Frontend" },
  stack: "HTML, CSS, JavaScript",
  site: "https://oleksandr-vyshnevskyi.github.io/Restaurant-Busienss.github.io/",
  cover: { file: "cover.webp", width: 1920, height: 1080 },
  content: {
    type: "brief",
    points: [
      { en: "Full-screen hero with table booking", pl: "Pełnoekranowe hero z rezerwacją stolika" },
      { en: "Dish gallery and menu", pl: "Galeria dań i menu" },
      { en: "Table booking form", pl: "Formularz rezerwacji stolika" },
    ],
    shots: [
      { file: "screen-1.webp", width: 1920, height: 1080 },
      { file: "screen-2.webp", width: 1920, height: 1080 },
    ],
  },
};
