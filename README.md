# JohnXSec Portfolio

Security engineering portfolio for Yohannes Biruk (JohnXSec). Built with
React, TypeScript, Vite, Tailwind CSS, and React Router.

## Folder structure

```
src/
├── components/   # Header, Footer, Layout, SectionTitle, ProjectCard
├── pages/        # One file per route
├── sections/     # Composite sections reused on pages (e.g. ResearchTeaser)
├── data/         # Content: projects.ts, experience.ts, types.ts
├── assets/
├── hooks/
└── App.tsx       # Route definitions
```

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/engineering` | Engineering projects |
| `/research/application-security` | Application Security research |
| `/research/security-automation` | Security Automation writing |
| `/experience` | Experience |
| `/certifications` | Certifications + Now |
| `/resume` | Resume download |
| `/contact` | Contact |

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Type-checks with `tsc -b` and builds a production bundle to `dist/` via
Vite. No environment variables are required — the site is fully static.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, "Add New Project" → import the repo.
3. Framework preset: **Vite** (auto-detected).
   - Build command: `npm run build`
   - Output directory: `dist`
4. No environment variables needed.
5. Deploy.

`vercel.json` is included with a rewrite rule so client-side routes (e.g.
`/research/application-security`) resolve correctly on refresh/direct link.

## Content notes

- Edit `src/data/projects.ts` to add/update engineering projects.
- Edit `src/data/experience.ts` to update experience entries and certifications.
- Research page copy lives directly in `src/pages/ApplicationSecurity.tsx`
  and `src/pages/SecurityAutomation.tsx`.
- To enable the resume download button, add a `resume.pdf` file to `public/`.
- `og-image.png` is referenced in `index.html` for social sharing but not
  included — add one to `public/` if you want link previews to show an image.
