import SectionTitle from "../components/SectionTitle";

export default function Resume() {
  return (
    <div className="fade-up py-16">
      <SectionTitle index="06" title="Resume" />
      <p className="mb-8 max-w-xl text-text-muted">
        A PDF version of my resume covering engineering and security
        experience, education, and certifications.
      </p>
      <a
        href="https://drive.google.com/file/d/1gJTrV0Raa6FBZLcylTwFsdbUDbghbBva/view?usp=sharing"
        target="_blank"
        rel="noreferrer"
        className="inline-block rounded-md border border-green px-5 py-2.5 text-sm text-green transition-all hover:shadow-[0_0_25px_rgba(16,185,129,.15)]"
      >
        → open resume
      </a>
    </div>
  );
}
