import type { Metadata } from "next";
import { ProjectView, projectMetadata, projectParams } from "@/views/project";

type Props = PageProps<"/projects/[slug]">;

export const dynamicParams = false;

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectView locale="en" slug={(await params).slug} />;
}
