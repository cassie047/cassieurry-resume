import type { Project } from "@/content/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-lg border border-border bg-card p-6 sm:p-8">
      <h2 className="text-2xl font-semibold">{project.title}</h2>
      <p className="mt-1 text-muted">
        {project.dates}
        {project.team && ` · ${project.team}`}
      </p>
      <p className="mt-1 text-muted">{project.technologies.join(", ")}</p>

      <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          className="mt-4 inline-block text-accent underline underline-offset-4"
        >
          Visit {project.title}
        </a>
      )}
    </article>
  );
}
