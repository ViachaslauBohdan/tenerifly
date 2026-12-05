---
paths:
  - "src/**/*.test.ts"
  - "src/**/*.test.tsx"
  - "src/test/**/*.ts"
  - "src/test/**/*.tsx"
  - "e2e/**/*.ts"
  - "e2e/**/*.feature"
---

# Testing

Unit/component tests use Vitest 2, jsdom, React Testing Library, `user-event`, and `jest-dom`. Browser tests use Cucumber and Playwright. Follow the existing test location and setup in `src/test/setup.ts` and `vitest.config.ts`.

- Test observable behavior and user outcomes rather than component internals, implementation-specific state, or hook call counts.
- Cover meaningful success, loading, empty, invalid-input, and failure states. For APIs and mutations, test validation, authorization boundaries, status/response contracts, and idempotency where applicable.
- Prefer focused unit tests for pure domain utilities and integration/component tests for behavior crossing service or UI boundaries.
- Keep tests deterministic and independent. Control time, network responses, randomness, and environment values explicitly; clean up mocks and state.
- Use accessible queries (`getByRole`, labels, and names) and `user-event` for realistic interaction. Avoid excessive snapshots and brittle selectors.
- Do not assume Server Components can be tested exactly like Client Components. Test extracted server/domain logic directly and use appropriate integration or browser coverage for framework rendering behavior.
- Run `npm test` for Vitest changes and relevant `npm run test:browser` or CI browser scripts for end-to-end flows. Report unavailable services, browser dependencies, or unrun tests.