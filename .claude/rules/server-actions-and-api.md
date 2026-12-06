---
paths:
  - "src/app/api/**/*.ts"
  - "src/lib/**/*.ts"
  - "src/features/**/api.ts"
---

# Server Mutations and API Boundaries

The current mutation/API architecture uses Next.js Route Handlers under `src/app/api`; no Server Action (`"use server"`) implementation was found. Continue using the established boundary unless a Server Action has a clear UX or architectural advantage. Do not introduce Server Actions by default.

- Keep transport and vendor integration logic outside presentation components. Reuse existing Strapi, Stripe, Resend, and Atlantico helpers where applicable.
- Validate request bodies, query parameters, headers, webhook signatures, and external API responses at runtime. Reject malformed input with an appropriate HTTP status.
- Authenticate and authorize each protected operation on the server. A hidden button, middleware redirect, or client-side login check is not authorization.
- Follow HTTP semantics, return deliberate status codes and consistent response shapes, and avoid exposing stack traces, secrets, or internal implementation details.
- Handle errors explicitly and preserve retry/idempotency behavior for payment/webhook operations. Revalidate only the data affected by a successful mutation.
- Apply rate limiting and abuse controls to public or sensitive endpoints when required by the endpoint's threat model; do not invent ineffective in-memory limits for a multi-instance deployment.
- If a Server Action is introduced, keep it focused, validate all arguments, enforce authorization inside the action, return serializable results, and revalidate affected data as required.
- There is no GraphQL client or GraphQL integration declared in this project. If one is introduced by an explicit task, use typed operations and preserve a separate validated API/domain boundary rather than embedding GraphQL transport in UI.