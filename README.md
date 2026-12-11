# Mission Realty

A public facing property discovery and inquiry experience built with React 19, TypeScript, Vite, React Router Framework Mode, and Tailwind CSS. The current release is a front end preview using clearly marked sample property data; property management, account, and inquiry services are intentionally not connected yet.

## Run locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Current UI

- Home page with property search and featured homes.
- Property listings with search, property type and bedroom filters, and rent sorting. Filters are shareable through URL query parameters.
- Property detail pages with amenities and an inquiry form.
- Services, About, FAQ, and Contact pages.
- Responsive layouts and a mobile navigation menu.
- A local SVG home illustration is used as the temporary property image.

Property and inquiry adapters live under `app/features/`. `app/features/properties/service.ts` and `app/features/inquiries/service.ts` are the boundaries to replace with Supabase-backed reads and secure inquiry writes. `app/lib/backend/config.ts` reads the public Supabase settings.

## Backend setup (later phase)

Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` when a Supabase project is available. Only the publishable/anonymous key belongs in browser code. Keep service role credentials server-side, and enforce permissions with Supabase Row Level Security policies.

The planned next backend steps are to agree the property and inquiry schema, set up authentication and roles, create RLS policies, connect listing and inquiry adapters, and configure image storage. Management dashboard modules, tenant and lease workflows, maintenance operations, payment tracking, and reporting belong to later roadmap phases.

## Recommended stack status

The repository already includes React 19, TypeScript, Vite, React Router, Tailwind CSS, Lucide icons, and Playwright. Supabase, Redux Toolkit, React Hook Form, Zod, Vitest, and React Testing Library from the roadmap are not installed. They are not needed for this mock-data UI; add them with the related data, validation, and testing phases. GitHub Actions and Vercel configuration are also not present yet.
