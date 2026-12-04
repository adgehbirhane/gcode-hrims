# HRIMS — Product Sales Website

Enterprise Human Resource, Biometric Attendance & Payroll platform sales website engineered by **GCode Technologies**.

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

- `src/app/` — App Router pages (`/`, `/pricing`, `/about`, `/contact`, `/api/demo-request`)
- `src/components/home/` — Interactive Hero option selector, sector marquee, highlights, command spotlight, sticky stacking platform pillars, ROI strip, ecosystem hub, roles carousel, FAQ, and CTA banner
- `src/components/layout/` — Promo bar, Mega-menu header, mobile drawer, and multi-column footer
- `src/components/pricing/` — Interactive headcount, hosting, and add-on quote estimator
- `src/data/` — Strongly typed HRIMS product and company content
- `test/` — Vitest unit and component tests
