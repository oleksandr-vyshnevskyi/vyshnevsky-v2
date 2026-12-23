import type { Project } from "../types";

export const vr: Project = {
  slug: "vr-lounge",
  name: "VR Lounge",
  year: "2023",
  group: "client",
  kind: { en: "Landing page for a VR venue", pl: "Landing salonu VR" },
  summary: {
    en: "A page for a virtual reality venue near Chicago: what to try, what it costs and how to get there.",
    pl: "Strona salonu wirtualnej rzeczywistości pod Chicago: co wypróbować, ile kosztuje i jak dojechać.",
  },
  role: { en: "Design and frontend", pl: "Projekt i frontend" },
  stack: "HTML, CSS, JavaScript, GSAP",
  site: "https://oleksandr-vyshnevskyi.github.io/VRLounge2.github.io/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "brief",
    points: [
      {
        en: "Attractions as cards with prices and photos of the place",
        pl: "Atrakcje jako karty z cenami i zdjęciami miejsca",
      },
      { en: "Answers to common questions", pl: "Odpowiedzi na częste pytania" },
      { en: "Separate page with the visitor waiver", pl: "Osobna strona ze zgodą uczestnika" },
    ],
    shots: [{ file: "screen-1.webp", width: 2880, height: 1620 }],
  },
};
