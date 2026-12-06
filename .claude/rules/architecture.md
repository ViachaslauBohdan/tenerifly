---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# Architecture

Use a simple feature-based architecture:

- `src/app` — App Router routes only: pages, layouts, route handlers, metadata. Route files compose feature components and load route data. The catalog routes (apartments, blog, cars, tours, transfers) sit in the `(catalog)` route group in both the root and `[locale]` trees so they share one `loading.tsx`.
- `src/features/<feature>` — business functionality (`apartments`, `cars`, `tours`, `transfers`, `blog`, `booking`, `home`, `payments`, …). A feature owns its `components/`, `hooks/`, `lib/` (pure logic and copy), `api.ts` (server-side data access) and `types.ts` (domain types). Create only the folders a feature actually needs.
- `src/components` — reusable UI used by two or more features. Shared components must not import from `src/features`.
- `src/lib` — shared infrastructure and integrations (Strapi client and cache in `lib/strapi.ts` and `lib/cmsCache.ts`, locale runtime helpers, SEO, JSON-LD, analytics).
- `src/hooks` — hooks shared by two or more features.
- `src/types` — types shared across features (locale, SEO, CMS, filters). Feature-only types belong in that feature's `types.ts`; component `Props` interfaces stay beside their component.
- `src/i18n` — JSON translation bundles (written by `scripts/fetch-translations.js`).

Keep it simple: no FSD, Clean or Hexagonal layering, no empty folders, no `index.ts` barrels without a real public-API need, and no circular dependencies. Features may use `src/components`, `src/lib`, `src/hooks`, `src/types` and, sparingly, another feature's public pieces (for example `booking` popups); shared code never depends on a feature. Follow nearby code when an area uses a more specific established pattern.

- Apply SOLID, DRY, KISS, separation of concerns, high cohesion, and low coupling pragmatically. These are decision aids, not a reason to create layers for their own sake.
- Keep UI, domain rules, and data access clearly separated where the code has meaningful complexity. Prefer a direct, testable function to a service/factory abstraction with no real reuse.
- Give each module and component one cohesive responsibility and one primary reason to change. Before adding behavior to an existing component, state its responsibility in one sentence and check whether the new behavior belongs to a distinct domain, interaction, or data-access concern.
- Do not combine route orchestration, remote data loading/mapping, business rules, form state, and several unrelated UI sections in one component when those concerns can be separated behind clear contracts. Keep route components as composition points and keep feature-specific pieces close to their feature.
- Treat a component or route file exceeding roughly 200 meaningful lines (excluding blank lines and comment-only lines) as a mandatory design-review signal, not an automatic failure. Identify its responsibilities and change boundaries; extract cohesive units when they can be understood, tested, and changed independently. Do not split solely to satisfy a line count or create pass-through components with no ownership.
- When reviewing existing large components, report the distinct responsibilities and the smallest useful extraction boundary. Refactor only the portion necessary for the task unless broader decomposition is explicitly requested.
- Put route-specific composition near its route and shared behavior in an existing shared location. Put feature-specific code in its feature folder and promote it to a shared location only when a second feature needs it. Consult `.cursor/rules/react-folder-structure.mdc` before moving or adding component files.
- Keep modules focused and dependencies directed toward stable domain contracts. Use dependency inversion only where it reduces real coupling or improves testability.
- Avoid god components, oversized route files, duplicated business rules, deep re-export barrels, and speculative frameworks.
- Inspect existing services and utilities before creating alternatives. Do not refactor unrelated modules while implementing a focused change.