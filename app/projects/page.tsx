import type { Metadata } from "next";
import Cat from "@/components/Cat";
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
      <div className="flex flex-col gap-6 sm:flex-row-reverse sm:items-end sm:justify-between">
        <Cat name="cat-on-terminal" className="h-auto w-40 sm:w-48" />
        <h1 className="text-4xl font-semibold tracking-tight">Projects</h1>
      </div>
      <div className="mt-10 grid items-start gap-6 sm:gap-10 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </>
  );
}
