---
paths:
  - "src/app/**/*.ts"
  - "src/app/**/*.tsx"
  - "src/features/**/api.ts"
  - "src/lib/**/*.ts"
---

# Data Fetching and Caching

The project uses Strapi through server-side services and `fetch`, with the shared fetch/cache core in `src/lib/strapi.ts` and `src/lib/cmsCache.ts` and per-feature data access in `src/features/<feature>/api.ts` (for example `getAllProperties` in `features/apartments/api.ts`). CMS page and fetch revalidation is currently configured around seven days, with route-specific exceptions and cache tags. Preserve the existing invalidation flow unless the task specifically changes it.

- In Next.js 15, server `fetch` is not persistently cached by default (`no-store`); opt into caching explicitly with `cache`, `next.revalidate`, or existing route settings. Do not copy assumptions from older Next.js guides.
- In Next.js 15, GET Route Handlers are not cached by default. Verify any intended caching behavior on the handler itself and distinguish it from the Data Cache and Full Route Cache.
- Understand the separate request memoization, Data Cache, Full Route Cache, and client Router Cache. GET request memoization during a Server Component render is not persistent caching; Route Handlers are outside that React render tree.
- Keep the page `revalidate` literals aligned with `CMS_PAGE_REVALIDATE` as documented in the code. Use existing cache tags and the authenticated revalidation endpoint for CMS invalidation; do not change tag names or TTLs casually.
- Cache only data whose freshness and user scope permit it. Never share user-specific or authorization-dependent responses through a public cache.
- Prefer server-side data access when it fits the route. Retain intentional client fetching for interactive workflows and use the existing API/service boundary rather than adding duplicate request logic.
- Handle loading, empty, nullable, and failure states explicitly. Do not turn integration failures into plausible success data unless the established contract requires a fallback.
- Avoid duplicate requests, but do not assume two requests deduplicate unless URL/options and the relevant render scope satisfy Next.js/React semantics.
- Re-check the version-matched [Next.js caching guide](https://nextjs.org/docs/15/app/guides/caching) before changing caching behavior.