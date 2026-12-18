import type { Project } from "@/content/types";

export const mediaUrl = (project: Project, file: string) => `/projects/${project.slug}/${file}`;

export const shortStack = (stack: string) => stack.split(", ").slice(0, 3).join(", ");
