import type { ProjectGroup } from "@/content/types";

export const stackKeys = ["react", "motion", "wordpress", "html"] as const;
export const groupKeys = [
  "product",
  "client",
  "concept",
] as const satisfies readonly ProjectGroup[];

export type StackKey = (typeof stackKeys)[number];
export type Filter = { stack: StackKey | null; group: ProjectGroup | null };

const tests: Record<StackKey, RegExp> = {
  react: /\b(React|Next\.js)\b/,
  motion: /\b(Three\.js|GSAP)\b/,
  wordpress: /\bWordPress\b/,
  html: /^HTML\b/,
};

export const stackTags = (stack: string) => stackKeys.filter((key) => tests[key].test(stack));

export const readFilter = (search: string): Filter => {
  const params = new URLSearchParams(search);
  const stack = params.get("stack");
  const group = params.get("type");
  return {
    stack: stackKeys.find((key) => key === stack) ?? null,
    group: groupKeys.find((key) => key === group) ?? null,
  };
};

export const filterQuery = ({ stack, group }: Filter) => {
  const params = new URLSearchParams();
  if (stack) params.set("stack", stack);
  if (group) params.set("type", group);
  const query = params.toString();
  return query ? `?${query}` : "";
};
