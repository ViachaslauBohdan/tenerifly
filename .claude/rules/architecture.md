---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# Architecture

Preserve the current feature/domain-oriented structure: `src/app` owns routes, `src/components` shared or feature UI, `src/services` integrations/data access, `src/lib` domain helpers, `src/hooks` shared hooks, and `src/types` shared contracts. Follow nearby code when an area uses a more specific established pattern.

- Apply SOLID, DRY, KISS, separation of concerns, high cohesion, and low coupling pragmatically. These are decision aids, not a reason to create layers for their own sake.
- Keep UI, domain rules, and data access clearly separated where the code has meaningful complexity. Prefer a direct, testable function to a service/factory abstraction with no real reuse.
- Give each module and component one cohesive responsibility and one primary reason to change. Before adding behavior to an existing component, state its responsibility in one sentence and check whether the new behavior belongs to a distinct domain, interaction, or data-access concern.
- Do not combine route orchestration, remote data loading/mapping, business rules, form state, and several unrelated UI sections in one component when those concerns can be separated behind clear contracts. Keep route components as composition points and keep feature-specific pieces close to their feature.
- Treat a component or route file exceeding roughly 200 meaningful lines (excluding blank lines and comment-only lines) as a mandatory design-review signal, not an automatic failure. Identify its responsibilities and change boundaries; extract cohesive units when they can be understood, tested, and changed independently. Do not split solely to satisfy a line count or create pass-through components with no ownership.
- When reviewing existing large components, report the distinct responsibilities and the smallest useful extraction boundary. Refactor only the portion necessary for the task unless broader decomposition is explicitly requested.
- Put route-specific composition near its route and shared behavior in an existing shared location. Consult `.cursor/rules/react-folder-structure.mdc` before moving or adding component files.
- Keep modules focused and dependencies directed toward stable domain contracts. Use dependency inversion only where it reduces real coupling or improves testability.
- Avoid god components, oversized route files, duplicated business rules, deep re-export barrels, and speculative frameworks.
- Inspect existing services and utilities before creating alternatives. Do not refactor unrelated modules while implementing a focused change.