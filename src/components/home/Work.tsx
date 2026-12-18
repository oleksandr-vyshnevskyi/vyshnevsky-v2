import { featuredProjects } from "@/content/projects";
import type { Dictionary } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { mediaUrl, shortStack, sizedUrl } from "@/lib/media";
import { WorkShowcase, type ShowcaseItem } from "./WorkShowcase";

type WorkProps = { locale: Locale; text: Dictionary["work"]; missing: string };

export function Work({ locale, text, missing }: WorkProps) {
  const items: ShowcaseItem[] = featuredProjects.map((project) => ({
    slug: project.slug,
    name: project.name,
    href: localePath(locale, `/projects/${project.slug}`),
    line: project.featured?.[locale] ?? project.summary[locale],
    kind: project.kind[locale],
    stack: shortStack(project.stack),
    image: mediaUrl(project, project.cover.file),
    texture: sizedUrl(mediaUrl(project, project.cover.file), 1920),
    thumb: sizedUrl(mediaUrl(project, project.cover.file), 1080),
    width: project.cover.width,
    height: project.cover.height,
    video: project.video && mediaUrl(project, project.video),
  }));

  return (
    <WorkShowcase
      items={items}
      text={text}
      missing={missing}
      allHref={localePath(locale, "/projects")}
    />
  );
}
