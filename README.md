# ŞEHZADE Next.js foundation

This local scaffold coexists with the audited static application. The root HTML, JavaScript, CSS, locale, image, and video files are preserved as implementation reference and are not part of the Next.js public bundle.

## Local commands

- `npm run dev` — run the Next.js development server.
- `npm run typecheck` — run strict TypeScript checks.
- `npm run lint` — lint only the new foundation source and configuration.
- `npm run format:check` — check formatting without rewriting the legacy snapshot.
- `npm run test` — run the Vitest foundation suite.
- `npm run build` — create a Next.js production build locally.
- `npm run build:cloudflare` — transform the app into `.open-next/` locally.
- `npm run preview:cloudflare` — build and run the Worker locally with Wrangler.
- `npm run cf-typegen` — regenerate binding types from `wrangler.jsonc`.

There is deliberately no deploy script.

## Architecture boundary

- App Router routes live in `app/`; they are React Server Components by default.
- Shared layout and route-shell components live in `components/`.
- shadcn/ui-compatible primitives live in `components/ui/` and are tracked as source.
- Tailwind CSS v4 uses CSS-first configuration in `app/globals.css`; approved brand values are exposed through CSS variables and theme utilities.
- Server-only Cloudflare binding access is centralized in `lib/cloudflare.ts`.
- D1 work is reserved under `db/` but migrations and seed data are intentionally deferred.
- Catalog photography and video remain outside `public/` until the media migration phase.

## Cloudflare placeholders

`wrangler.jsonc` contains only these unresolved preview placeholders:

- `replace-with-owner-approved-preview-worker-name`
- `replace-with-owner-approved-preview-d1-name`
- `YOUR_PREVIEW_D1_DATABASE_ID_HERE`
- `replace-with-owner-approved-preview-r2-bucket-name`

They require explicit owner authorization and external configuration. Do not replace them with production values, enable remote bindings, add domain routes, or deploy from this foundation.
