import type { Project } from "../types";

export const htp: Project = {
  slug: "htp-group",
  name: "HTP Group",
  year: "2025",
  group: "client",
  kind: { en: "Corporate website", pl: "Strona firmowa" },
  summary: {
    en: "A website for an American IT company that finds specialists, runs remote teams and handles payroll.",
    pl: "Strona amerykańskiej firmy IT, która szuka specjalistów, prowadzi zdalne zespoły i obsługuje płace.",
  },
  role: { en: "Design and frontend", pl: "Projekt i frontend" },
  stack: "HTML, CSS, JavaScript",
  site: "https://oleksandr-vyshnevskyi.github.io/HTP.github.io/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  review: "igor",
  content: {
    type: "brief",
    points: [
      {
        en: "Four pages: home, services, about and contact",
        pl: "Cztery strony: główna, usługi, o firmie i kontakt",
      },
      {
        en: "Services explained in short blocks, one idea each",
        pl: "Usługi opisane w krótkich blokach, jedna myśl na blok",
      },
      { en: "A phone call is always one click away", pl: "Telefon zawsze o jedno kliknięcie" },
    ],
    shots: [
      { file: "screen-1.webp", width: 2880, height: 1620 },
      { file: "screen-2.webp", width: 2880, height: 1620 },
    ],
  },
};
