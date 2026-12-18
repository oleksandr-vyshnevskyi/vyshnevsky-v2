import type { Project } from "../types";
import { domek } from "./domek";
import { taskflow } from "./taskflow";
import { adAerospace } from "./ad-aerospace";
import { strata } from "./strata";
import { halny } from "./halny";
import { shelf } from "./shelf";
import { qbl } from "./qbl";
import { htp } from "./htp";
import { kaas } from "./kaas";
import { levantine } from "./levantine";
import { nations } from "./nations";
import { dream } from "./dream";
import { ski } from "./ski";
import { vr } from "./vr";
import { karma } from "./karma";

export const projects: Project[] = [
  domek,
  taskflow,
  adAerospace,
  strata,
  halny,
  shelf,
  qbl,
  htp,
  kaas,
  levantine,
  nations,
  dream,
  ski,
  vr,
  karma,
];

export const featuredProjects = projects.filter((project) => project.featured);

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);

export function nextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
