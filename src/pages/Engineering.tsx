import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Engineering() {
  return (
    <div className="fade-up py-16">
      <SectionTitle index="01" title="Engineering" />
      <p className="mb-10 max-w-2xl text-text-muted">
        Projects I've built or am actively building — spanning security
        tooling, backend services, and full-stack applications.
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
