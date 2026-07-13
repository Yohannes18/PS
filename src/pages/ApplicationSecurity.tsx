import SectionTitle from "../components/SectionTitle";

const testingAreas = [
  "Authentication testing",
  "Authorization and access control testing (including IDOR and privilege escalation)",
  "API security assessment",
  "Input validation and injection vulnerabilities",
  "Session management analysis",
  "Business logic testing",
  "Secure design principles",
];

const methodology = [
  "Reconnaissance and application mapping",
  "Understanding architecture and trust boundaries",
  "Identifying attack surfaces",
  "Manual testing combined with automation",
  "Risk assessment and reporting",
  "Providing remediation guidance",
];

const tools = ["Burp Suite", "Nmap", "ffuf", "Browser DevTools", "Custom scripts", "Security automation tooling"];

export default function ApplicationSecurity() {
  return (
    <div className="fade-up py-16">
      <span className="text-xs tracking-widest text-text-dark">RESEARCH</span>
      <h1 className="mb-10 mt-2 text-3xl text-text-primary">Application Security</h1>

      <section className="mb-14 max-w-2xl">
        <SectionTitle index="01" title="Overview" accent="red" />
        <div className="space-y-4 text-text-muted">
          <p>
            My interest in application security centers on understanding how
            applications actually work, identifying where their security
            boundaries sit, testing the assumptions behind those boundaries,
            and helping improve the overall security posture — not just
            finding bugs, but understanding why they happened.
          </p>
          <p>
            I cover the OWASP Top 10 as a baseline, then go deeper into
            authentication and session security, authorization flaws such as
            IDOR and privilege escalation, API security testing, input
            validation issues, secure file handling, and threat modeling.
          </p>
        </div>
      </section>

      <section className="mb-14">
        <SectionTitle index="02" title="Security Testing Areas" accent="red" />
        <ul className="grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          {testingAreas.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-border px-4 py-3 text-sm text-text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14 max-w-2xl">
        <SectionTitle index="03" title="Methodology" accent="red" />
        <ol className="space-y-3">
          {methodology.map((step, i) => (
            <li key={step} className="flex gap-3 text-text-muted">
              <span className="text-red">{String(i + 1).padStart(2, "0")}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-14">
        <SectionTitle index="04" title="Tools & Techniques" accent="red" />
        <div className="flex flex-wrap gap-3">
          {tools.map((tool) => (
            <span
              key={tool}
              className="rounded-lg border border-border bg-bg-card px-3 py-1.5 text-sm text-text-primary transition-colors hover:border-red hover:text-red"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      <section className="max-w-2xl">
        <SectionTitle index="05" title="Learning Journey" accent="red" />
        <p className="text-text-muted">
          I keep improving through hands-on labs, real-world assessments, CTF
          challenges, and ongoing security research. I don't claim expertise
          across every domain of application security — this is an area I'm
          actively developing depth in, one assessment at a time.
        </p>
      </section>
    </div>
  );
}
