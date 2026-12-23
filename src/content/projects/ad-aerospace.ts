import type { Project } from "../types";

export const adAerospace: Project = {
  slug: "ad-aerospace",
  name: "AD Aerospace",
  year: "2026",
  group: "client",
  kind: { en: "Corporate website redesign", pl: "Redesign strony firmowej" },
  summary: {
    en: "A new website for a British manufacturer of aircraft video surveillance systems: new look, new structure and a catalogue the team edits without a developer.",
    pl: "Nowa strona brytyjskiego producenta systemów monitoringu wideo dla samolotów: nowy wygląd, nowa struktura i katalog, który zespół edytuje bez developera.",
  },
  role: { en: "Design, UX and development", pl: "Projekt, UX i wdrożenie" },
  stack: "WordPress, PHP, JavaScript, Three.js",
  featured: {
    en: "Full redesign and WordPress build in four languages, including right-to-left Arabic.",
    pl: "Pełny redesign i wdrożenie w WordPressie w czterech językach, w tym arabskim pisanym od prawej do lewej.",
  },
  site: "https://ad-aero.com/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  review: "mark",
  content: {
    type: "story",
    chapters: [
      {
        title: { en: "The aircraft is the menu", pl: "Samolot zamiast menu" },
        text: {
          en: "No hunting through part numbers: a visitor clicks a point on the fuselage and lands in the right group of cameras.",
          pl: "Bez przeszukiwania numerów części: wystarczy kliknąć punkt na kadłubie, aby trafić do właściwej grupy kamer.",
        },
        shots: [
          {
            file: "ad-map.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Map of an aircraft with clickable points",
              pl: "Mapa samolotu z klikalnymi punktami",
            },
          },
        ],
        crop: "none",
      },
      {
        title: { en: "One template, every product", pl: "Jeden szablon, każdy produkt" },
        text: {
          en: "Each type of content has a single template. The team adds a camera in WordPress and its page comes out with the same layout and specification table as the rest.",
          pl: "Każdy typ treści ma jeden szablon. Zespół dodaje kamerę w WordPressie, a jej strona dostaje ten sam układ i tabelę parametrów co pozostałe.",
        },
        shots: [
          {
            file: "ad-list.webp",
            width: 2880,
            height: 2012,
            alt: { en: "List of aerospace cameras", pl: "Lista kamer lotniczych" },
          },
          {
            file: "ad-item.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Page of a single camera with its specification",
              pl: "Strona pojedynczej kamery z parametrami",
            },
          },
        ],
        tabs: { en: ["List", "Product"], pl: ["Lista", "Produkt"] },
        crop: "0 0",
      },
      {
        title: { en: "Arabic turns the page around", pl: "Arabski odwraca całą stronę" },
        text: {
          en: "Arabic reads from right to left, so the whole layout is mirrored: logo, menu, columns and tables. Switch the language and compare.",
          pl: "Po arabsku czyta się od prawej do lewej, więc odbity jest cały układ: logo, menu, kolumny i tabele. Przełącz język i porównaj.",
        },
        shots: [
          {
            file: "ad-en.webp",
            width: 2880,
            height: 2012,
            alt: { en: "About page in English", pl: "Strona O nas po angielsku" },
          },
          {
            file: "ad-ar.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "The same page in Arabic, mirrored",
              pl: "Ta sama strona po arabsku, w odbiciu",
            },
          },
        ],
        tabs: { en: ["English", "Arabic"], pl: ["Angielski", "Arabski"] },
        crop: "none",
      },
      {
        title: { en: "3D that waits for its turn", pl: "3D, które czeka na swoją kolej" },
        text: {
          en: "The 360° model of the 4K camera starts loading only when a visitor scrolls to it. Everyone else gets a lighter page.",
          pl: "Model 360° kamery 4K zaczyna się ładować dopiero wtedy, gdy ktoś do niego dojdzie. Pozostali dostają lżejszą stronę.",
        },
        shots: [
          {
            file: "ad-3d.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Viewer of the 3D camera model while it loads",
              pl: "Podgląd modelu 3D kamery w trakcie ładowania",
            },
          },
        ],
        crop: "50% 100%",
      },
    ],
    factsTitle: { en: "What the client got", pl: "Co dostał klient" },
    facts: [
      {
        label: { en: "Control over the content", pl: "Kontrola nad treścią" },
        text: {
          en: "Every page, product and document can be edited in WordPress without a developer",
          pl: "Każdą stronę, produkt i dokument można edytować w WordPressie bez developera",
        },
      },
      {
        label: { en: "Four languages", pl: "Cztery języki" },
        text: {
          en: "English, Chinese, Russian and Arabic",
          pl: "Angielski, chiński, rosyjski i arabski",
        },
      },
      {
        label: { en: "An agreed design", pl: "Uzgodniony projekt" },
        text: {
          en: "The whole site was approved as an HTML prototype before any WordPress work",
          pl: "Cała strona została zaakceptowana jako prototyp HTML przed pracą w WordPressie",
        },
      },
      {
        label: { en: "Accessibility and speed", pl: "Dostępność i szybkość" },
        text: {
          en: "Checked against WCAG 2.0 level A and tuned with PageSpeed on the live server",
          pl: "Sprawdzona według WCAG 2.0 na poziomie A i zoptymalizowana w PageSpeed na serwerze produkcyjnym",
        },
      },
    ],
  },
};
