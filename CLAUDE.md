# Claude Code Instructions

This repository is a Next.js 15.4.10 App Router application using React 19.2.3 and TypeScript 5.8.3. It uses `src/app` for routes, feature modules in `src/features` (components, hooks, lib, `api.ts` data access, `types.ts`), shared UI/infrastructure in `src/components` and `src/lib`, Strapi-backed data access, Next.js Route Handlers, middleware, Vitest/Testing Library, and Cucumber/Playwright browser tests.

Before changing code, read the applicable files in `.claude/rules/` and inspect the nearest existing implementation and tests. Also respect the useful component organization and React conventions in `.cursor/rules/react-folder-structure.mdc` and `.cursor/rules/react-standards.mdc`; do not remove or silently contradict them.

## Working Agreement

- Follow the installed Next.js 15 and React 19 APIs and the conventions already established in this repository. Do not apply Next.js 16 `proxy` conventions or assume newer defaults.
- Prefer small, focused, backward-compatible changes. Do not refactor unrelated code or introduce a library, global store, abstraction layer, or architectural pattern without a concrete need.
- Apply the single-responsibility standard to components and modules. For components above roughly 200 meaningful lines, review their responsibilities and extraction boundaries; split only cohesive, independently changeable concerns, not just to meet a size target. Follow `.claude/rules/architecture.md` and `.claude/rules/react.md` for the review criteria.
- Keep server-only code, credentials, authorization, and trusted data operations on the server. Treat all browser and request input as untrusted.
- Explain consequential architecture, caching, security, and compatibility decisions, and identify likely regressions.
- Run the narrowest relevant tests, plus applicable lint and type checks. Report commands and checks that could not be completed. Never conceal TypeScript/ESLint errors or disable rules just to obtain a passing result.
- Do not modify dependencies or package scripts unless specifically requested. Do not change runtime behavior outside the task.

## Specialized Rules

Read the relevant guides before working in each area:

- Next.js routing and conventions: `.claude/rules/nextjs.md`
- React design principles: `.claude/rules/react.md`
- Server and Client Components: `.claude/rules/server-components.md`, `.claude/rules/client-components.md`
- TypeScript and architecture: `.claude/rules/typescript.md`, `.claude/rules/architecture.md`
- Data, caching, API boundaries, and state: `.claude/rules/data-fetching-and-caching.md`, `.claude/rules/server-actions-and-api.md`, `.claude/rules/state-management.md`
- Performance, security, SEO/accessibility, tests, and quality: `.claude/rules/performance.md`, `.claude/rules/security.md`, `.claude/rules/seo-and-accessibility.md`, `.claude/rules/testing.md`, `.claude/rules/code-quality.md`

## Existing Tooling

- `npm test` runs Vitest; `npm run test:browser` runs Cucumber browser tests. Use the repository's existing scripts and test locations.
- `npm run lint` invokes `next lint`. `next.config.js` sets `eslint.ignoreDuringBuilds: true`, so a successful production build does not prove lint passes.
- `npx tsc --noEmit` is the direct TypeScript check. TypeScript strict mode is enabled.
- Prettier, React Compiler, Redux/Zustand, and a GraphQL client are not declared project dependencies. Do not assume they are configured or add them as part of routine changes.