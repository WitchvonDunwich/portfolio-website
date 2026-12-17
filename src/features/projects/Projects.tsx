import { categories, projects } from "./data";
import { ProjectTabs } from "./ProjectTabs";

export function Projects() {
  return <ProjectTabs categories={categories} projects={projects} />;
}
