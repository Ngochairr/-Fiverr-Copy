# Fiverr — Fiverr-inspired CyberSoft marketplace

A Next.js App Router + TypeScript marketplace starter using the CyberSoft Fiverr API. The UI uses Bootstrap 5 and a responsive Fiverr design system.

## Run locally

1. Install Node.js LTS.
2. Copy `.env.example` to `.env.local` and enter the API token issued by your course/API administrator.
3. Run `npm install` and `npm run dev`.
4. Open `http://localhost:3000`.

## API configuration

Swagger: https://fiverrnew.cybersoft.edu.vn/swagger/v1/swagger.json

The browse endpoints currently used are:
- `GET /api/cong-viec/phan-trang-tim-kiem`
- `GET /api/cong-viec/lay-cong-viec-chi-tiet/{id}`
- `GET /api/cong-viec/lay-menu-loai-cong-viec`

The API token is read from server-only `CYBERSOFT_TOKEN`; never use a `NEXT_PUBLIC_` prefix for secrets. Verify endpoint names, response envelopes and request schemas against the live Swagger before implementing additional workflows. The UI falls back to sample data for browsing when the API is unavailable; sample data is not production data.

## Screens in the starter

Home, search, gig detail, login/register demo forms, seller profile demo, create-gig demo, and sample orders. Some of these pages are visual scaffolds and are **not yet complete API-backed workflows**. Do not present demo authentication, publishing, checkout, or orders as production functionality.

## Final-project documents

- `docs/WIREFRAME_SPEC.md` — Figma/Balsamiq screens, flows, responsive frames and states.
- `docs/PROJECT_COMPLIANCE.md` — requirement-by-requirement tracker and remaining work.
- `docs/TEAM_TASKS.csv` — importable team task plan for Excel/Trello/Jira.
- `docs/DEPLOYMENT.md` — GitHub/Vercel deployment steps.

## Clean-code conventions

Use camelCase for variables and functions; PascalCase for React components, types and classes. CSS selectors use conventional kebab-case. Keep functions small and single-purpose, avoid unused variables and duplicated logic, and comment only where the reasoning is not obvious. Keep API access and data mapping in `src/lib`, reusable UI in `src/components`, and route screens in `src/app`.

## Important project status

This ZIP is the original starter updated with a security/configuration cleanup and project-compliance documents. The team must still create the actual Figma/Balsamiq file, verify the full Swagger contract, implement the remaining required workflows, and test/deploy the final build. The compliance tracker is intentionally honest about these outstanding items.
