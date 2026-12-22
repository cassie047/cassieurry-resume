import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: `Projects | ${profile.name}`,
  description: `Software projects by ${profile.name}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <h1 className="text-4xl font-semibold tracking-tight">Projects</h1>
      <div className="mt-8 space-y-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </>
  );
}
