import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";

const cards = [
  {
    to: "/research/application-security",
    title: "Application Security",
    tag: "TOPICS",
    items: ["OWASP Top 10", "Authentication Testing", "Authorization Issues", "API Security", "Threat Modeling"],
    linkLabel: "read research",
  },
  {
    to: "/research/security-automation",
    title: "Security Automation",
    tag: "WRITING",
    items: ["Building scanners", "Risk scoring systems", "Pentesting methodology", "Secure development"],
    linkLabel: "view articles",
  },
];

export default function ResearchTeaser() {
  return (
    <section id="research" className="py-4">
      <SectionTitle index="02" title="Research" accent="red" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="group relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-white/[0.04] to-black/40 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-red hover:shadow-[0_15px_40px_rgba(0,0,0,.5),0_0_25px_rgba(239,68,68,.15)]"
          >
            <span className="absolute left-0 top-0 h-0.5 w-0 bg-red transition-all duration-300 group-hover:w-full" />
            <div className="mb-4 flex items-start justify-between gap-3">
              <h3 className="text-white">{c.title}</h3>
              <span className="whitespace-nowrap border border-border px-2 py-0.5 text-[0.65rem] text-red">
                {c.tag}
              </span>
            </div>
            <ul className="space-y-1 text-sm text-text-muted">
              {c.items.map((i) => (
                <li key={i}>• {i}</li>
              ))}
            </ul>
            <span className="mt-4 inline-block text-sm text-red">→ {c.linkLabel}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
