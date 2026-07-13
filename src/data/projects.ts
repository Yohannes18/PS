import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "red-horn",
    title: "Red Horn",
    tag: "IN DEVELOPMENT",
    description:
      "A security testing framework I'm building for automated vulnerability assessment, reporting, and security workflow automation. The goal is to reduce repetitive manual steps during assessments while keeping a human in the loop for validation.",
    stack: ["FastAPI", "React", "TypeScript", "Security Automation"],
    linkLabel: "view architecture",
    linkHref: "#",
    accent: "green",
  },
  {
    slug: "goaudit",
    title: "GoAudit",
    tag: "OPEN SOURCE (IN DEVELOPMENT)",
    description:
      "A lightweight security auditing CLI built in Go. It handles a recon workflow, keeps audit history, generates reports, and walks through a manual testing checklist so nothing gets skipped during an assessment.",
    stack: ["Go", "SQLite", "CLI Engineering"],
    linkLabel: "view repository",
    linkHref: "https://github.com/Yohannes18/Goaudit",
    accent: "green",
  },
  {
    slug: "abugida-tutor",
    title: "Abugida Tutor",
    tag: "SOFTWARE DEVELOPMENT",
    description:
      "An educational platform I worked on that focuses on backend engineering, API design, and collaborative software development with a small team.",
    stack: ["Backend APIs", "Database Design", "Team Development"],
    linkLabel: "case study",
    linkHref: "https://github.com/GDSC-Hackathon-Backend/TutorX-Django/tree/main/tutorx",
    accent: "green",
  },
  {
    slug: "nodus",
    title: "NODUS",
    tag: "GDG HACKATHON",
    description:
      "A scalable freelance marketplace connecting clients with solvers providing AI-enhanced solutions. Built with a feature-based frontend architecture focused on maintainability, type safety, and efficient state management.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "TanStack Query",
      "Zod",
      "Axios",
    ],
    linkLabel: "view architecture",
    linkHref: "https://github.com/orgs/Hackathon-Nodus/repositories",
    accent: "green",
  },
  {
    slug: "crypto-search",
    title: "Crypto Search Application",
    tag: "WEB APP",
    description:
      "A cryptocurrency discovery platform that lets users search information about cryptocurrencies, exchanges, and NFTs using the CoinGecko API. Includes real-time data, dynamic search, a responsive interface, theme persistence, and structured error handling.",
    stack: ["React", "API Integration", "REST APIs", "Local Storage", "Responsive UI"],
    linkLabel: "view project",
    linkHref: "https://github.com/Yohannes18/crypto-search-app",
    accent: "green",
  },
];
