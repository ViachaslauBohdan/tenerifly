---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
  - "middleware.ts"
  - "next.config.js"
  - "vitest.config.ts"
---

# Code Quality

Follow the existing ESLint flat configuration (`eslint.config.mjs`) extending `next/core-web-vitals` and `next/typescript`. No Prettier configuration or dependency was found; do not claim files were Prettier-checked or introduce formatting churn.

- Use descriptive names, consistent local formatting, small cohesive functions, and explicit error behavior. Avoid unexplained magic values and unused imports/variables.
- Before completing a component change, review its responsibility and size: summarize its purpose in one sentence, check that unrelated data, state, and presentation concerns are not coupled, and perform a decomposition review above roughly 200 meaningful lines. Record why a large component remains cohesive when no safe, useful extraction exists; do not make arbitrary line-count-driven splits.
- Follow established UI conventions, including current Mantine/Tailwind usage and icon libraries. Do not add dependencies for functionality already provided by the project.
- Keep changes focused, reviewable, and backward-compatible where possible. Update tests and relevant documentation when behavior or contracts change.
- Never disable or weaken lint/type rules just to pass a check. If a suppression is truly necessary, make it as narrow as possible and explain why.
- Run the relevant lint and type checks. `next.config.js` currently sets `eslint.ignoreDuringBuilds: true`, so do not treat `next build` as lint validation.
- Avoid unrelated cleanup and generated-file churn. Call out existing failures separately from regressions caused by the change.