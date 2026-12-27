import type { Project } from "../types";

export const crm: Project = {
  slug: "crm-calendar",
  name: "CRM Calendar",
  year: "2025",
  group: "client",
  kind: { en: "Landing page for a SaaS tool", pl: "Landing narzędzia SaaS" },
  summary: {
    en: "A landing page for an AI tool that plans a brand's email and SMS campaigns. A repeat order from the same client.",
    pl: "Landing narzędzia AI, które planuje kampanie e-mail i SMS marki. Kolejne zlecenie od tego samego klienta.",
  },
  role: { en: "Design and frontend", pl: "Projekt i frontend" },
  stack: "HTML, Tailwind CSS, JavaScript, GSAP",
  tools: "HTML, Tailwind CSS, JavaScript, GSAP, ScrollTrigger, Swiper, SplitType",
  site: "https://oleksandr-vyshnevskyi.github.io/CRM.github.io/",
  cover: { file: "cover.webp", width: 1920, height: 1080 },
  review: "ivan",
  content: {
    type: "brief",
    points: [
      {
        en: "Hero slider and text animations on scroll",
        pl: "Slider w hero i animacje tekstu przy przewijaniu",
      },
      { en: "Feature accordion", pl: "Akordeon z funkcjami" },
      { en: "Four pricing plans", pl: "Cztery plany cenowe" },
    ],
    shots: [
      { file: "screen-1.webp", width: 1920, height: 1080 },
      { file: "screen-2.webp", width: 1920, height: 1080 },
    ],
  },
};
