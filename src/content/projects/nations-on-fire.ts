import type { Project } from "../types";

export const nations: Project = {
  slug: "nations-on-fire",
  name: "Nations On Fire",
  year: "2023",
  group: "client",
  kind: { en: "Foundation website", pl: "Strona fundacji" },
  summary: {
    en: "A multi-page website for a Polish foundation that organises events around the world.",
    pl: "Wielostronicowa strona polskiej fundacji, która organizuje wydarzenia na całym świecie.",
  },
  role: { en: "Frontend for Dreamer Studio", pl: "Frontend dla Dreamer Studio" },
  stack: "HTML, CSS, JavaScript, GSAP",
  site: "https://oleksandr-vyshnevskyi.github.io/Nations-On-Fire-git.io/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "brief",
    points: [
      { en: "Full-screen video on the first page", pl: "Wideo na cały ekran na pierwszej stronie" },
      {
        en: "Events with their own pages, media and a support page",
        pl: "Wydarzenia z osobnymi stronami, media i strona wsparcia",
      },
      { en: "Motion made with GSAP", pl: "Animacje w GSAP" },
    ],
    shots: [
      { file: "screen-1.webp", width: 2880, height: 1620 },
      { file: "screen-2.webp", width: 2880, height: 1620 },
    ],
  },
};
