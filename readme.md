# gCODE HRIMS — Product Website

Enterprise Human Resource, Biometric Attendance & Payroll platform website engineered by **gCODE Technologies**.

## Commands

```bash
pnpm dev           # Start local development server
pnpm build         # Production Next.js build
pnpm check-types   # TypeScript type check
pnpm lint          # Biome lint & format check
pnpm test          # Run Vitest unit & component tests
pnpm verify        # Run typecheck, lint, tests, and production build
```

## Architecture

- `src/app/` — App Router pages (`/`, `/about`, `/pricing`, `/blogs`, `/blogs/[slug]`, `/contact`, `/api/demo-request`)
- `src/components/home/` — Minimal executive hero, scroll-driven 3D 14-stage employee lifecycle, platform capabilities & outcomes, leadership role views, FAQ, and CTA banner
- `src/components/layout/` — Floating header with navigation, mobile drawer, and multi-column footer
- `src/components/pricing/` — Streamlined 3-edition comparison and interactive plan recommender
- `src/data/` — Strongly typed gCODE HRIMS lifecycle, capability, blog, FAQ, and company content
- `test/` — Vitest unit and component tests
