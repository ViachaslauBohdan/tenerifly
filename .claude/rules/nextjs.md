---
paths:
  - "src/app/**/*.ts"
  - "src/app/**/*.tsx"
  - "middleware.ts"
  - "next.config.js"
---

# Next.js Conventions

This project uses Next.js 15.4.10 with the App Router under `src/app`. Use the version-matched App Router documentation and existing route conventions. Do not use Pages Router APIs or Next.js 16 `proxy.ts` conventions unless the project is deliberately migrated.

- Use file-system routing and the established conventions for `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, metadata files, and `route.ts`.
- Keep route files focused on route composition and route-level data/configuration. Keep reusable domain and UI code in `src/features/<feature>` or, when shared, in `src/components`, `src/lib`, `src/hooks`, and `src/types` (see `architecture.md`).
- Preserve the localized route layout and locale-link utilities. Do not create competing routing or locale systems.
- Use nested layouts, route groups, parallel routes, intercepting routes, and streaming only when they solve a demonstrated product need.
- Choose static, dynamic, or revalidated rendering intentionally. Check route-level `revalidate`, `dynamic`, and fetch options together; do not make a whole route dynamic to solve a single uncached value.
- `src/app/api/**/route.ts` contains the current HTTP API boundary. Middleware is `src/middleware.ts` (with a `src/` directory Next.js ignores a root-level `middleware.ts`); follow that convention for this installed version.
- Do not assume Partial Prerendering is active. It is not enabled in the inspected `next.config.js`; verify version support and project configuration before proposing it.

Primary reference: [Next.js 15 App Router](https://nextjs.org/docs/15/app).