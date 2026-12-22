import Card from "@/components/Card";
import Highlights from "@/components/Highlights";
import Tags from "@/components/Tags";
import type { Project } from "@/content/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Card>
      <h2 className="text-2xl font-semibold">{project.title}</h2>
      <p className="mt-1 mb-5 text-muted">
        {project.dates}
        {project.team && ` · ${project.team}`}
      </p>
      <Tags items={project.technologies} />
      <Highlights items={project.highlights} label={`More about ${project.title}`} />
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          className="mt-6 inline-block text-accent underline underline-offset-4"
        >
          Visit {project.title}
        </a>
      )}
    </Card>
  );
}
