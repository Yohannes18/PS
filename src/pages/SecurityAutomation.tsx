import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";

const toolAreas = [
  "Building custom security scanners",
  "Automating reconnaissance workflows",
  "Creating vulnerability assessment tools",
  "Generating security reports",
  "Managing assessment history and findings",
];

const riskFactors = [
  "Categorizing vulnerabilities based on impact",
  "Considering authentication requirements and exploitability",
  "Understanding business impact",
  "Prioritizing remediation efforts",
];

const testingMethodology = [
  "Recon automation",
  "Web application testing workflows",
  "API security automation",
  "Combining automated discovery with manual validation",
  "Reducing false positives",
];

export default function SecurityAutomation() {
  return (
    <div className="fade-up py-16">
      <span className="text-xs tracking-widest text-text-dark">WRITING</span>
      <h1 className="mb-10 mt-2 text-3xl text-text-primary">Security Automation</h1>

      <section className="mb-14 max-w-2xl">
        <SectionTitle index="01" title="Overview" accent="red" />
        <p className="text-text-muted">
          Security automation, to me, is about reducing repetitive manual
          tasks, improving consistency during assessments, and creating
          better workflows for security engineers. A good security tool
          should help an engineer understand risk, collect useful
          information, and make better decisions not just generate alerts.
        </p>
      </section>

      <section className="mb-14">
        <SectionTitle index="02" title="Engineering Security Tools" accent="red" />
        <ul className="grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          {toolAreas.map((item) => (
            <li key={item} className="rounded-lg border border-border px-4 py-3 text-sm text-text-muted">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14 max-w-2xl">
        <SectionTitle index="03" title="Risk Scoring & Security Analysis" accent="red" />
        <ul className="space-y-2">
          {riskFactors.map((item) => (
            <li key={item} className="flex gap-2 text-text-muted">
              <span className="text-red">•</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14 max-w-2xl">
        <SectionTitle index="04" title="Security Testing Methodology" accent="red" />
        <ul className="space-y-2">
          {testingMethodology.map((item) => (
            <li key={item} className="flex gap-2 text-text-muted">
              <span className="text-red">•</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14 max-w-2xl">
        <SectionTitle index="05" title="Projects & Experiments" accent="red" />
        <p className="mb-4 text-text-muted">
          This page connects directly to what I'm building in engineering:
        </p>
        <ul className="space-y-2 text-text-muted">
          <li>
            → <Link to="/engineering" className="text-green hover:underline">Red Horn</Link> — security testing framework
          </li>
          <li>
            → <Link to="/engineering" className="text-green hover:underline">GoAudit</Link> — security auditing CLI
          </li>
          <li>→ Custom scripts written for individual security assessments</li>
        </ul>
      </section>

      <section className="max-w-2xl">
        <SectionTitle index="06" title="Future Direction" accent="red" />
        <p className="text-text-muted">
          I want to keep exploring more scalable security platforms,
          smarter automation, and better offensive security workflows —
          building tools that make security work more effective, not just
          faster.
        </p>
      </section>
    </div>
  );
}
