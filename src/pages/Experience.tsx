import SectionTitle from "../components/SectionTitle";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <div className="fade-up py-16">
      <SectionTitle index="03" title="Experience" />
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
        {experience.map((e) => (
          <div key={e.org}>
            <h3 className="mb-4 text-lg text-text-primary">{e.org}</h3>
            <ul className="space-y-2">
              {e.points.map((p) => (
                <li key={p} className="flex gap-2 text-text-muted">
                  <span className="text-green">■</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
