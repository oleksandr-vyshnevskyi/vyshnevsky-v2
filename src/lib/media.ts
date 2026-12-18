import type { Project } from "@/content/types";

export const mediaUrl = (project: Project, file: string) => `/media/${project.slug}/${file}`;

export const sizedUrl = (src: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=90`;

export const shortStack = (stack: string) => stack.split(", ").slice(0, 3).join(", ");
