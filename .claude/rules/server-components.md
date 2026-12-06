---
paths:
  - "src/app/**/*.tsx"
---

# Server Components

In the App Router, components are Server Components by default. Keep code on the server when it does not require browser interactivity.

- Fetch server-owned data close to where it is consumed through the feature data modules (`src/features/<feature>/api.ts`, built on `src/lib/strapi.ts`) for CMS/Strapi data.
- Do not use client hooks, event handlers, browser globals, or client-only packages in Server Components.
- Keep secrets, privileged API tokens, authorization, and server-only dependencies out of modules imported by Client Components. Use a server-only boundary where it prevents accidental client imports.
- Pass only serializable values to Client Components. Do not pass server functions, class instances, or secret-bearing objects across the boundary.
- Do not duplicate requests just to pass data through a large component tree; use the existing data service and rely only on documented request memoization/caching behavior.
- Add Suspense or a route `loading.tsx` when it improves progressive rendering and provides a useful fallback. Do not add empty boundaries without a user-visible benefit.
- Keep route data and business logic out of presentation-only components where a service or domain helper already owns it.