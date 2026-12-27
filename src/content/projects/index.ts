import type { Project } from "../types";
import { domek } from "./domek";
import { taskflow } from "./taskflow";
import { adAerospace } from "./ad-aerospace";
import { strata } from "./strata";
import { halny } from "./halny-barbering";
import { shelf } from "./react-product-catalog";
import { qbl } from "./qbl";
import { htp } from "./htp-group";
import { kaas } from "./kaas-kitchens";
import { levantine } from "./levantine-collective";
import { nations } from "./nations-on-fire";
import { dream } from "./dream-apart";
import { ski } from "./skicarv";
import { vr } from "./vr-lounge";
import { karma } from "./karma-hair-transplant";
import { opony } from "./oponyplus";
import { iml } from "./iml-technology";
import { crm } from "./crm-calendar";
import { restaurant } from "./restaurant-business";
import { matrix } from "./matrix-technology";
import { finsweet } from "./finsweet";

export const projects: Project[] = [
  domek,
  taskflow,
  adAerospace,
  strata,
  halny,
  opony,
  shelf,
  qbl,
  htp,
  kaas,
  crm,
  levantine,
  nations,
  dream,
  ski,
  vr,
  karma,
  iml,
  matrix,
  restaurant,
  finsweet,
];

export const featuredProjects = projects.filter((project) => project.featured);

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);

export function nextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
