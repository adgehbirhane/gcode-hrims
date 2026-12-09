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
- `src/components/home/` — Hero & device showcase, trusted institutions, highlights, command spotlight, sticky stacking platform pillars, ROI impact, ecosystem hub, role workflows, FAQ, and CTA banner
- `src/components/layout/` — Floating header with navigation, mobile drawer, and multi-column footer
- `src/components/pricing/` — Tier comparison and interactive headcount, hosting & add-on recommendation tool
- `src/data/` — Strongly typed gCODE HRIMS product, blog, FAQ, and company content
- `test/` — Vitest unit and component tests
