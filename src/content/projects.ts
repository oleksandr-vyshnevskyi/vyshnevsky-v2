import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "domek",
    name: "Domek",
    year: "2026",
    kind: { en: "Full-stack booking platform", pl: "Platforma rezerwacji full-stack" },
    stack: "Next.js, TypeScript, Prisma, PostgreSQL",
  },
  {
    slug: "taskflow",
    name: "TaskFlow",
    year: "2026",
    kind: { en: "Full-stack planner", pl: "Planer full-stack" },
    stack: "React, TypeScript, NestJS, PostgreSQL",
  },
  {
    slug: "ad-aerospace",
    name: "AD Aerospace",
    year: "2026",
    kind: { en: "Corporate website redesign", pl: "Redesign strony firmowej" },
    stack: "WordPress, PHP, JavaScript, Three.js",
  },
  {
    slug: "strata",
    name: "STRATA",
    year: "2026",
    kind: { en: "3D product landing", pl: "Landing produktowy 3D" },
    stack: "Three.js, GSAP, JavaScript, Vite",
  },
  {
    slug: "halny",
    name: "Halny",
    year: "2026",
    kind: { en: "Barbershop website", pl: "Strona barbershopu" },
    stack: "Next.js, TypeScript, GSAP, SCSS Modules",
  },
  {
    slug: "shelf",
    name: "Shelf",
    year: "2026",
    kind: { en: "React product catalogue", pl: "Katalog produktów w React" },
    stack: "React, TypeScript, Vite, React Router",
  },
  {
    slug: "qbl",
    name: "QBL Systems",
    year: "2023",
    kind: { en: "B2B website", pl: "Strona B2B" },
    stack: "HTML, CSS, JavaScript",
  },
];
