export interface Project {
  slug: string;
  title: string;
  tag: string;
  description: string;
  stack: string[];
  linkLabel: string;
  linkHref: string;
  accent: "green" | "red";
}

export interface ExperienceEntry {
  org: string;
  points: string[];
}

export interface Certification {
  name: string;
}
