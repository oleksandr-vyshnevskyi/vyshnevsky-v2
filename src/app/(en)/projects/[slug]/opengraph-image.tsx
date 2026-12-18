import { ogSize, ogType } from "@/views/og";
import { projectCard, projectCardParams } from "@/views/og-images";

export const size = ogSize;
export const contentType = ogType;
export const alt = "Oleksandr Vyshnevskyi, project";
export const generateStaticParams = projectCardParams;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return projectCard("en", (await params).slug);
}
