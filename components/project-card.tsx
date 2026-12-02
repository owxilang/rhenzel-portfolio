import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 ${project.featured ? "sm:p-8" : ""}`}>
      <div className="mb-8 flex items-center justify-between">
        <span className="eyebrow">{project.category}</span>
        <span className="text-xs text-muted">{project.year}</span>
      </div>
      <h3 className="text-xl font-medium tracking-tight">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-muted">{project.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span key={item} className="rounded-full border border-line px-3 py-1 text-[11px] text-muted">{item}</span>
        ))}
      </div>
      <div className="mt-7 flex items-center gap-5 border-t border-line pt-5 text-sm">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
            Live project <ArrowUpRight size={15} />
          </a>
        )}
        {project.sourceUrl && (
          <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-foreground">
            <Github size={15} /> Source
          </a>
        )}
        {!project.liveUrl && !project.sourceUrl && <span className="text-xs text-muted">Case study in progress</span>}
      </div>
    </article>
  );
}
