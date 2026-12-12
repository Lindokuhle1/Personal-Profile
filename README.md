# Lindokuhle Ngcongo — Portfolio

A responsive professional portfolio for telematics, data analytics, IoT and software development. Built with React, TypeScript, Vite, Tailwind CSS and reusable, configuration-driven sections.

## Requirements

- Node.js 20.19+ (or 22.12+)
- npm

## Install and run

```sh
npm install
npm run dev
```

## Quality checks and production build

```sh
npm run typecheck
npm run build
npm run preview
```

The production files are generated in `dist/`. Deploy this directory to Vercel or another static host. The Vercel project can use its Vite preset and the default build command, `npm run build`.

## CI/CD

`.github/workflows/ci-cd.yml` runs `npm audit`, the TypeScript check and production build on pushes and pull requests to `main` or `master`. Production deployment is intentionally gated. To enable it, add the GitHub repository variable `VERCEL_DEPLOY=true` and repository secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`. Until enabled, CI runs without requiring deployment credentials.

## Updating portfolio content

Edit the typed configuration files in `src/data/`:

- `profile.ts` — name, role, summary, bio, location, photo and CV path.
- `experience.ts` — current and previous employment.
- `projects.ts` — project details, technologies, features, status and real repository/demo URLs.
- `skills.ts` — skill categories and technologies.
- `education.ts` — qualifications and subjects.
- `certifications.ts` — verified credentials only.
- `socials.ts` — LinkedIn and GitHub URLs.
- `interests.ts` and `services.ts` — areas of interest and work.

The website intentionally uses placeholders for contact details, employment dates, certifications, social links and achievements that have not been provided. Do not publish unverified details.

### Profile image

Replace `public/images/profile.jpg` with the preferred portrait. The location is configured in `src/data/profile.ts`.

### CV download

Place the approved PDF at `public/files/lindokuhle-ngcongo-cv.pdf`, then set `cvAvailable` to `true` in `src/data/profile.ts`. Until the file is supplied, the site clearly marks the CV as coming soon instead of linking to a missing download.

### Projects

Add entries to `src/data/projects.ts` or `personalProjects`. Each project needs a unique URL-safe `slug`. Repository and live-demo links are optional and only render when real URLs are configured. Project pages are available at `/projects/<slug>`.

### Contact form

The contact form validates input with React Hook Form and Zod. It is not connected to an email service or backend and does not send or store submissions. Add a verified email address in `src/data/profile.ts` or configure a real form service before enabling message delivery.

### SEO and domain

Update the page metadata in `index.html` and replace `your-domain.example` in `public/robots.txt` and `public/sitemap.xml` after choosing a public domain.

## Structure

```text
public/          Static images, CV files, favicon and SEO files
src/components/  Shared layout, common UI and page sections
src/data/        Typed portfolio content configuration
src/hooks/       Theme state
src/pages/       Home, project detail and not-found routes
src/styles/      Design system and responsive styling
src/types/       Shared content interfaces
```
