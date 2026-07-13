import type { Project } from "../data/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-white/[0.04] to-black/40 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-green hover:shadow-[0_15px_40px_rgba(0,0,0,.5),0_0_25px_rgba(16,185,129,.15)]">
      <span className="absolute left-0 top-0 h-0.5 w-0 bg-green transition-all duration-300 group-hover:w-full" />

      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="text-white">{project.title}</h3>
        <span className="whitespace-nowrap border border-border px-2 py-0.5 text-[0.65rem] text-green">
          {project.tag}
        </span>
      </div>

      <p className="text-sm text-text-muted">{project.description}</p>

      <p className="mt-4 text-xs text-text-dark">
        Stack: <span className="text-text-secondary">{project.stack.join(" • ")}</span>
      </p>

      <a
        href={project.linkHref}
        className="mt-4 inline-block text-sm text-green hover:underline"
        target={project.linkHref.startsWith("http") ? "_blank" : undefined}
        rel={project.linkHref.startsWith("http") ? "noreferrer" : undefined}
      >
        → {project.linkLabel}
      </a>
    </article>
  );
}
