import { ProjectsView, projectsMetadata } from "@/views/projects";

export const metadata = projectsMetadata("pl");

export default function Page() {
  return <ProjectsView locale="pl" />;
}
