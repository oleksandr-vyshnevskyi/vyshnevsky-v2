import type { Project } from "../types";

export const levantine: Project = {
  slug: "levantine-collective",
  name: "Levantine Collective",
  year: "2025",
  group: "client",
  kind: { en: "Page for a cultural collective", pl: "Strona kolektywu kulturalnego" },
  summary: {
    en: "A page for a creative community in London that tells the stories of the Levant through art and craft.",
    pl: "Strona londyńskiej społeczności twórczej, która opowiada o Lewancie przez sztukę i rzemiosło.",
  },
  role: { en: "Design and frontend", pl: "Projekt i frontend" },
  stack: "HTML, CSS, JavaScript",
  site: "https://oleksandr-vyshnevskyi.github.io/LevantineCollective.github.io/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "brief",
    points: [
      { en: "An eight-question quiz about the region", pl: "Quiz o regionie z ośmioma pytaniami" },
      {
        en: "The story of the founder, laid out like a magazine",
        pl: "Historia założycielki w układzie jak z magazynu",
      },
      { en: "A film about traditional embroidery", pl: "Film o tradycyjnym hafcie" },
    ],
    shots: [
      { file: "screen-1.webp", width: 2880, height: 1620 },
      { file: "screen-2.webp", width: 1440, height: 810 },
    ],
  },
};
