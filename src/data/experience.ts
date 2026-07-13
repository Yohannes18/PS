import type { Certification, ExperienceEntry } from "./types";

export const experience: ExperienceEntry[] = [
  {
    org: "INSA Summer Program",
    points: [
      "Security validation across internal tools and services",
      "FastAPI backend development",
      "Worked inside a security-focused engineering workflow",
    ],
  },
  {
    org: "GDG AASTU",
    points: [
      "Backend development with Node.js, Django, and Flask",
      "Designed and developed REST API services",
      "Worked with databases and backend architecture",
      "Collaborated in team-based software projects",
    ],
  },
];

export const certifications: Certification[] = [
  { name: "CS50x" },
  { name: "CS50P" },
  { name: "CS50 Cybersecurity" },
  { name: "Cisco Cybersecurity" },
  { name: "INSA Summer Camp" },
  { name: "Junior Ethical Hacker" },
];
