---
paths:
  - "src/**/*.tsx"
---

# React Principles

Use React 19 function components and the current guidance at [react.dev](https://react.dev/learn). For Next.js-specific server/client responsibilities, also read the corresponding component rule.

- Keep render pure: the same inputs produce the same UI; do not mutate external state or perform side effects during render.
- Follow the Rules of Hooks. Call hooks at the top level of function components or custom hooks, in a stable order.
- Prefer composition over inheritance and small components with one clear responsibility. Avoid god components and excessive prop plumbing; introduce context only for genuinely shared cross-tree data.
- Apply the single-responsibility test to every component you create or materially change: it should have one coherent UI/interaction purpose. If it independently owns data fetching, domain transformations, complex state transitions, and multiple unrelated rendered sections, separate those concerns at the nearest useful boundary.
- A component over roughly 200 meaningful lines requires an explicit decomposition review. Extract a child component or custom hook only when it has a cohesive responsibility, meaningful ownership, or independent test value; line count alone is not a reason to split.
- For an existing oversized component, preserve behavior and extract incrementally. Keep state with the component that owns the interaction, pass narrow props, and avoid moving logic into generic helpers that obscure the feature.
- Keep state close to its owner, store the minimum necessary, and derive values from props/state during render rather than duplicating them.
- Preserve one-way data flow and immutable updates. Represent mutually exclusive states with discriminated unions rather than contradictory boolean flags.
- Use declarative UI and semantic HTML. Choose controlled inputs when React must own the value; use uncontrolled inputs when native form behavior is sufficient.
- Extract focused custom hooks for reusable stateful behavior or to isolate a coherent interaction, not merely to move a few lines.
- Use Effects to synchronize with external systems. Prefer event handlers, render-time derivation, or framework data loading when those fit. Avoid unnecessary `useMemo` and `useCallback`; see `performance.md` for optimization guidance.
- Do not assume React Compiler is enabled. Keep components compiler-friendly and avoid manual memoization unless profiling, a measured need, or an API contract justifies it.
- Make interactive controls keyboard-operable and accessible; use native elements where possible.