import type { Project } from "../types";

export const qbl: Project = {
  slug: "qbl",
  name: "QBL Systems",
  year: "2023",
  group: "client",
  kind: { en: "B2B website", pl: "Strona B2B" },
  summary: {
    en: "A website for a maker of industrial storage and shelving systems, with a product catalogue, references and technology pages.",
    pl: "Strona producenta systemów magazynowych i regałów z katalogiem produktów, referencjami i sekcjami o technologii.",
  },
  role: { en: "Frontend development for Dreamer Studio", pl: "Frontend dla Dreamer Studio" },
  stack: "HTML, CSS, JavaScript",
  featured: {
    en: "The whole frontend of a multi-page B2B site, built from an agency design.",
    pl: "Cały frontend wielostronicowego serwisu B2B według projektu agencji.",
  },
  site: "https://oleksandr-vyshnevskyi.github.io/QBL.github.io/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "story",
    chapters: [
      {
        title: { en: "The whole range in one menu", pl: "Cała oferta w jednym menu" },
        text: {
          en: "The company sells seven groups of systems. The menu opens them all at once, each with a picture and a short explanation.",
          pl: "Firma sprzedaje siedem grup systemów. Menu otwiera je wszystkie naraz, każdą ze zdjęciem i krótkim opisem.",
        },
        shots: [
          {
            file: "qbl-menu.webp",
            width: 2880,
            height: 1620,
            alt: { en: "Open product menu", pl: "Otwarte menu produktów" },
          },
        ],
        crop: "0 0",
      },
      {
        title: { en: "Proof next to the product", pl: "Dowód tuż obok produktu" },
        text: {
          en: "References are sorted by the kind of place: ski rental, ski depot, shop. A visitor goes straight to projects like their own.",
          pl: "Referencje są podzielone według rodzaju miejsca: wypożyczalnia nart, przechowalnia, sklep. Odwiedzający od razu trafia na realizacje podobne do swojej.",
        },
        shots: [
          {
            file: "qbl-references.webp",
            width: 2880,
            height: 1620,
            alt: { en: "Reference highlights with filters", pl: "Wybrane referencje z filtrami" },
          },
        ],
        crop: "0 0",
      },
      {
        title: { en: "A strict grid, kept everywhere", pl: "Ścisła siatka na każdej stronie" },
        text: {
          en: "Large photographs, monospaced headlines and no decoration. My job was to carry the agency’s design onto every page without losing that order.",
          pl: "Duże zdjęcia, nagłówki o stałej szerokości znaków i żadnych ozdób. Moim zadaniem było przenieść projekt agencji na każdą stronę bez utraty tego porządku.",
        },
        shots: [
          {
            file: "qbl-planning.webp",
            width: 2880,
            height: 1620,
            alt: { en: "Section about the planning process", pl: "Sekcja o procesie planowania" },
          },
        ],
        crop: "0 0",
      },
    ],
    factsTitle: { en: "My part", pl: "Moja część" },
    facts: [
      {
        label: { en: "Design", pl: "Projekt graficzny" },
        text: { en: "Made by Dreamer Studio", pl: "Dreamer Studio" },
      },
      {
        label: { en: "Frontend", pl: "Frontend" },
        text: {
          en: "All of it, more than 20 pages in about two weeks",
          pl: "Całość, ponad 20 stron w około dwa tygodnie",
        },
      },
      {
        label: { en: "Screens", pl: "Ekrany" },
        text: { en: "From wide monitors down to phones", pl: "Od szerokich monitorów po telefony" },
      },
      {
        label: { en: "Tools", pl: "Narzędzia" },
        text: { en: "Plain HTML, CSS and JavaScript", pl: "Czysty HTML, CSS i JavaScript" },
      },
    ],
  },
};
