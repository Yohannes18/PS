import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { certifications } from "../data/experience";
import TerminalHeroIcon from "../components/TerminalHeroIcon";

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current">
      <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.25l8 5.25 8-5.25V7H4Zm16 10V9l-7.45 4.89a1 1 0 0 1-1.1 0L4 9v8h16Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current">
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.8-.25.8-.56v-2.2c-3.27.71-3.96-1.37-3.96-1.37-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.72.08-.72 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.75-1.56-2.6-.3-5.34-1.3-5.34-5.8 0-1.28.46-2.32 1.2-3.14-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.22 1.2a11.1 11.1 0 0 1 5.86 0c2.24-1.51 3.22-1.2 3.22-1.2.64 1.6.24 2.78.12 3.08.74.82 1.2 1.86 1.2 3.14 0 4.52-2.75 5.5-5.37 5.8.42.36.8 1.08.8 2.18v3.23c0 .31.22.67.81.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current">
      <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 8.5h3.96V21H3V8.5ZM9.5 8.5h3.79v1.71h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.08V21h-3.96v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.95V21H9.5V8.5Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 fill-current">
      <path d="M21.75 4.86 18.9 19.2c-.21 1.07-.84 1.33-1.73.83l-4.78-3.52-2.3 2.22c-.25.25-.46.46-.94.46l.34-4.88 8.88-8.03c.39-.34-.08-.53-.6-.19L6.4 13.41 1.66 11.9c-1.03-.32-1.05-1.03.22-1.53L20.1 3.38c.87-.31 1.63.2 1.65 1.48Z" />
    </svg>
  );
}

function SocialIcon({ label }: { label: string }) {
  switch (label) {
    case "Email":
      return <EmailIcon />;
    case "GitHub":
      return <GitHubIcon />;
    case "LinkedIn":
      return <LinkedInIcon />;
    case "Telegram":
      return <TelegramIcon />;
    default:
      return null;
  }
}

export default function Home() {
  const researchAreas = [
    {
      title: "Application Security",
      tag: "TOPICS",
      href: "/research/application-security",
      points: ["OWASP Top 10", "Authentication Testing", "Authorization Issues", "API Security", "Threat Modeling"],
      linkLabel: "read research",
    },
    {
      title: "Security Automation",
      tag: "WRITING",
      href: "/research/security-automation",
      points: ["Building scanners", "Risk scoring systems", "Pentesting methodology", "Secure development"],
      linkLabel: "view articles",
    },
  ];

  return (
    <>
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="hero-section">
          <div className="status-badge">AVAILABLE_FOR_SECURITY_ENGINEERING</div>

          <h1 className="main-title">
            Yohannes Biruk
            <br />
            <span>JohnXSec</span>
          </h1>

          <p className="hero-desc">
            Software Developer specializing in security engineering, offensive security,
            and secure backend systems.
            <br />
            <br />
            Building security tools.
            <br />
            Testing applications.
            <br />
            Researching vulnerabilities.
          </p>

          <p className="focus-line">
            CURRENT_FOCUS: <span className="focus-val">Web Security / API Security / Security Automation / Go</span>
          </p>
        </div>

        <TerminalHeroIcon />
      </section>

      <hr className="divider" />

      <section id="engineering">
        <h2 className="section-title">
          <span className="prefix-green">01.</span> Projects
        </h2>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.slug} className="project-card hover-green">
              <div className="card-header">
                <h3>{project.title}</h3>
                <span className="tag-label">{project.tag}</span>
              </div>

              <p className="card-desc">
                {project.description}
                <br />
                <br />
                Stack: {project.stack.join(" • ")}
              </p>

              <a
                href={project.linkHref}
                className="card-link"
                target={project.linkHref.startsWith("http") ? "_blank" : undefined}
                rel={project.linkHref.startsWith("http") ? "noreferrer" : undefined}
              >
                → {project.linkLabel}
              </a>
            </article>
          ))}
        </div>
      </section>

      <hr className="divider" />

      <section id="research">
        <h2 className="section-title">
          <span className="prefix-red">02.</span> Research
        </h2>

        <div className="project-grid">
          {researchAreas.map((area) => (
            <Link key={area.title} to={area.href} className="project-card hover-red">
              <div className="card-header">
                <h3>{area.title}</h3>
                <span className="tag-label">{area.tag}</span>
              </div>

              <ul className="meta-list">
                {area.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>

              <span className="card-link">→ {area.linkLabel}</span>
            </Link>
          ))}
        </div>
      </section>

      <hr className="divider" />

      <section id="experience">
        <h2 className="section-title">
          <span className="prefix-green">03.</span> Experience
        </h2>

        <div className="split-footer-grid">
          <div className="list-block">
            <h3 className="section-title">Security Engineering</h3>
            <ul className="meta-list">
              <li>
                <span className="square-indicator green">■</span>
                <strong>INSA Summer Program</strong>
              </li>
              <li>Security validation</li>
              <li>FastAPI backend development</li>
              <li>Security-focused engineering workflow</li>
            </ul>
          </div>

          <div className="list-block">
            <h3 className="section-title">Software Development</h3>
            <ul className="meta-list">
              <li>
                <span className="square-indicator green">■</span>
                <strong>GDG AASTU</strong>
              </li>
              <li>Backend development with Node.js, Django, and Flask</li>
              <li>Designed and developed REST API services</li>
              <li>Worked with databases and backend architecture</li>
              <li>Collaborated in team-based software projects</li>
            </ul>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section>
        <h2 className="section-title">
          <span className="prefix-green">04.</span> Certifications
        </h2>

        <div className="badge-cloud">
          {certifications.map((certification) => (
            <span key={certification.name} className="pill-badge">
              {certification.name}
            </span>
          ))}
        </div>
      </section>

      <hr className="divider" />

      <section>
        <h2 className="section-title">
          <span className="prefix-red">05.</span> Now
        </h2>

        <ul className="meta-list">
          <li>
            <strong>Building:</strong> Red Horn / GoAudit
          </li>
          <li>
            <strong>Learning:</strong> Windows Internals / Active Directory / Advanced Offensive Security
          </li>
          <li>
            <strong>Exploring:</strong> Security automation and vulnerability research
          </li>
        </ul>
      </section>

      <hr className="divider" />

      <section id="contact">
        <h2 className="section-title">
          <span className="prefix-green">06.</span> Contact
        </h2>

        <ul className="max-w-md space-y-4">
          {[
            { label: "Email", value: "johannes0590@gmail.com", href: "mailto:johannes0590@gmail.com" },
            { label: "GitHub", value: "github.com/Yohannes", href: "https://github.com/yohannes18" },
            { label: "LinkedIn", value: "linkedin.com/in/johannes-biruk", href: "https://linkedin.com/in/j0hn-31ruk" },
            { label: "Telegram", value: "Johnnyxsec", href: "https://t.me/MrXbill" },
          ].map((contact) => (
            <li key={contact.label} className="flex flex-col gap-1 border-b border-border pb-3">
              <span className="text-xs text-green">{contact.label}</span>
              <a
                href={contact.href}
                className="flex items-center gap-2 hover:underline"
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
              >
                <SocialIcon label={contact.label} />
                <span>{contact.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
