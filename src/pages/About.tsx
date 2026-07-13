import SectionTitle from "../components/SectionTitle";

export default function About() {
  return (
    <div className="fade-up py-16">
      <SectionTitle index="00" title="About" />
      <div className="max-w-2xl space-y-5 text-text-muted">
        <p>
          I'm Yohannes Biruk, working under <span className="text-green">JohnXSec</span> —
          a software developer focused on security engineering, offensive security,
          and secure backend systems.
        </p>
        <p>
          My day-to-day work sits at the intersection of building software and
          testing it for weaknesses. I write backend services, then try to break
          the same class of systems from the outside authentication flows,
          authorization boundaries, and API surfaces in particular.
        </p>
        <p>
          I'm currently developing experience in Windows internals, Active
          Directory, and more advanced offensive security topics, while
          continuing to build practical tooling like{" "}
          <span className="text-green">Red Horn</span> and{" "}
          <span className="text-green">GoAudit</span>.
        </p>
        <p>
          I try to stay honest about where I am: I'm not presenting myself as an
          expert across every security domain. This site documents real
          engineering and research work as it happens.
        </p>
      </div>
    </div>
  );
}
