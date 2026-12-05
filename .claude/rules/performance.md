---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
  - "next.config.js"
---

# Performance

Optimize measured bottlenecks and protect the existing server-rendering and caching model. Do not trade correctness or readability for speculative micro-optimizations.

- Keep Client Component boundaries small and avoid shipping server-only dependencies or unnecessary JavaScript to the browser.
- Avoid unnecessary Effects, state updates, and rerenders. Do not add `useMemo` or `useCallback` by default; first identify expensive work or a referential-stability requirement, and profile when appropriate.
- React Compiler is not declared or enabled in the inspected configuration. Keep code compatible with compiler expectations, but do not assume automatic memoization or add compiler dependencies/configuration in routine work.
- Use `next/image` for optimized images when compatible with the source and layout. Preserve configured remote image allowlists; do not broaden them without need.
- Use `next/font` and the established font setup for new font usage. Avoid adding external font/script requests without evaluating privacy, performance, and existing consent behavior.
- Use dynamic imports for genuinely heavy client-only modules when deferring them helps. Do not delay critical route content or add Suspense solely to make code look optimized.
- Preserve explicit CMS revalidation and cache-tag behavior. Verify both data freshness and route output when changing caching.
- Consider Core Web Vitals and bundle impact for user-facing changes. Measure before broad optimization.