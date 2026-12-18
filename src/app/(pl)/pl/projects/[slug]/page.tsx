import type { Metadata } from "next";
import { ProjectView, projectMetadata, projectParams } from "@/views/project";

type Props = PageProps<"/pl/projects/[slug]">;

export const dynamicParams = false;

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMetadata("pl", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectView locale="pl" slug={(await params).slug} />;
}
