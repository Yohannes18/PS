import SectionTitle from "../components/SectionTitle";
import { certifications } from "../data/experience";

export default function Certifications() {
  return (
    <div className="fade-up py-16">
      <SectionTitle index="04" title="Certifications" />
      <div className="flex flex-wrap gap-3">
        {certifications.map((c) => (
          <span
            key={c.name}
            className="rounded-lg border border-border bg-bg-card px-3 py-1.5 text-sm text-text-primary transition-colors hover:border-green hover:text-green"
          >
            {c.name}
          </span>
        ))}
      </div>

      <div className="mt-16 max-w-2xl">
        <SectionTitle index="05" title="Now" accent="red" />
        <ul className="space-y-3 text-text-muted">
          <li><strong className="text-white">Building:</strong> Red Horn / GoAudit</li>
          <li><strong className="text-white">Learning:</strong> Windows Internals / Active Directory / Advanced Offensive Security</li>
          <li><strong className="text-white">Exploring:</strong> Security automation and vulnerability research</li>
        </ul>
      </div>
    </div>
  );
}
