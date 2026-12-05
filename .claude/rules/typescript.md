---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
  - "middleware.ts"
---

# TypeScript Standards

The project enables `strict` and `noEmit`, uses TypeScript 5.8.3, and permits JavaScript via `allowJs`. Keep new and changed TypeScript strict and compatible with the configured compiler.

- Avoid `any`; use `unknown` for untrusted values and narrow it with runtime checks. Do not propagate unchecked JSON as a trusted generic type.
- Define clear public component props and API input/output contracts. Prefer inference for obvious local values and explicit types at module boundaries.
- Use discriminated unions for variants and state machines; use generics when they preserve meaningful relationships between input and output types.
- Avoid unnecessary casts, non-null assertions, and broad index signatures. Fix the source of a typing gap rather than hiding it.
- Validate external data at runtime before treating it as a domain model. Type annotations and `response.json() as T` do not validate network data.
- Keep external DTOs distinct from domain/UI models when mapping, legacy schemas, or vendor-specific nullable fields require transformation. Reuse shared project types instead of creating duplicates.
- Preserve nullability from API responses and handle absent values intentionally.
- Do not widen compiler options or suppress diagnostics to make a task pass. Run `npx tsc --noEmit` after relevant changes.