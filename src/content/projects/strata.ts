import type { Project } from "../types";

export const strata: Project = {
  slug: "strata",
  name: "STRATA",
  year: "2026",
  group: "concept",
  kind: { en: "3D product landing", pl: "Landing produktowy 3D" },
  summary: {
    en: "A concept landing page for a rugged field chronograph. One continuous scene follows the scroll through five chapters.",
    pl: "Koncepcyjny landing wytrzymałego zegarka terenowego. Jedna ciągła scena podąża za scrollem przez pięć rozdziałów.",
  },
  role: { en: "Concept, design and development", pl: "Koncepcja, projekt i wdrożenie" },
  stack: "Three.js, GSAP, JavaScript, Vite",
  featured: {
    en: "A film trailer for a fictional watch, told in real-time 3D instead of video.",
    pl: "Zwiastun filmowy fikcyjnego zegarka, opowiedziany w 3D na żywo zamiast wideo.",
  },
  site: "https://oleksandr-vyshnevskyi.github.io/Strata.github.io/",
  code: "https://github.com/oleksandr-vyshnevskyi/Strata.github.io",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "story",
    chapters: [
      {
        title: { en: "The watch knows what time it is", pl: "Ten zegarek wie, która jest godzina" },
        text: {
          en: "The hands on the 3D model show the local time of whoever is looking. Night falls in this chapter and the dial starts to glow.",
          pl: "Wskazówki modelu 3D pokazują lokalny czas osoby, która na niego patrzy. W tym rozdziale zapada noc, a tarcza zaczyna świecić.",
        },
        shots: [
          {
            file: "strata-night.webp",
            width: 2880,
            height: 1620,
            alt: {
              en: "Night chapter with a close-up of the watch",
              pl: "Nocny rozdział ze zbliżeniem zegarka",
            },
          },
        ],
        crop: "85% 0",
      },
      {
        title: { en: "Scroll takes it apart", pl: "Scroll rozbiera go na części" },
        text: {
          en: "The page is one continuous scene in five chapters. As you scroll, the camera moves and the case opens layer by layer. There is no video and nothing reloads.",
          pl: "Cała strona to jedna ciągła scena w pięciu rozdziałach. Podczas przewijania kamera się porusza, a koperta otwiera się warstwa po warstwie. Bez wideo i bez przeładowań.",
        },
        shots: [
          {
            file: "strata-anatomy.webp",
            width: 2880,
            height: 1620,
            alt: { en: "The watch taken apart into layers", pl: "Zegarek rozłożony na warstwy" },
          },
        ],
        crop: "50% 0",
      },
      {
        title: { en: "Four colours, one model", pl: "Cztery kolory, jeden model" },
        text: {
          en: "Pick a version and the model changes on the spot, without loading another picture.",
          pl: "Wybierasz wersję, a model zmienia się na miejscu, bez wczytywania kolejnego zdjęcia.",
        },
        shots: [
          {
            file: "strata-cast.webp",
            width: 2880,
            height: 1620,
            alt: { en: "Choosing a version of the watch", pl: "Wybór wersji zegarka" },
          },
          {
            file: "strata-colours.webp",
            width: 2880,
            height: 1620,
            alt: { en: "All four colours of the watch", pl: "Wszystkie cztery kolory zegarka" },
          },
        ],
        tabs: { en: ["On the page", "All four"], pl: ["Na stronie", "Wszystkie"] },
        crop: "none",
      },
      {
        title: { en: "The same film on a phone", pl: "Ten sam film na telefonie" },
        text: {
          en: "All five chapters work on a tall screen too, with a layout of their own.",
          pl: "Wszystkie pięć rozdziałów działa też na wysokim ekranie, we własnym układzie.",
        },
        shots: [
          {
            file: "strata-phone.webp",
            width: 3600,
            height: 1800,
            alt: {
              en: "Five chapters on phone screens",
              pl: "Pięć rozdziałów na ekranach telefonu",
            },
          },
        ],
        crop: "none",
      },
    ],
    factsTitle: { en: "What holds it up", pl: "Na czym to stoi" },
    facts: [
      {
        label: { en: "Sound without files", pl: "Dźwięk bez plików" },
        text: {
          en: "Rain and thunder are made in the browser with the Web Audio API",
          pl: "Deszcz i grzmoty powstają w przeglądarce dzięki Web Audio API",
        },
      },
      {
        label: { en: "No WebGL, no problem", pl: "Bez WebGL też działa" },
        text: {
          en: "The page still works without 3D and respects reduced-motion settings",
          pl: "Strona działa bez 3D i respektuje ustawienie ograniczonego ruchu",
        },
      },
      {
        label: { en: "Tests", pl: "Testy" },
        text: {
          en: "Playwright checks the page automatically, including accessibility with axe-core",
          pl: "Playwright sprawdza stronę automatycznie, a axe-core jej dostępność",
        },
      },
      {
        label: { en: "Speed and accessibility", pl: "Szybkość i dostępność" },
        text: {
          en: "Lighthouse: 98 for performance, 100 for accessibility",
          pl: "Lighthouse: 98 za wydajność, 100 za dostępność",
        },
      },
    ],
  },
};
