---
paths:
  - "src/app/api/**/*.ts"
  - "src/app/**/*.tsx"
  - "src/lib/**/*.ts"
  - "src/features/**/api.ts"
  - "middleware.ts"
---

# Security

Treat browser input, URL values, cookies, webhook payloads, and external API responses as untrusted. Keep trust decisions on the server.

- Never expose secrets or privileged credentials through Client Components or `NEXT_PUBLIC_*` environment variables. The repository contains legacy Strapi token references using a `NEXT_PUBLIC_` name; do not copy that pattern, and do not claim a referenced value is safe for client use without tracing its build and import path.
- Authorize every protected server operation at the operation boundary. Use the established admin session helpers and preserve constant-time comparisons and cookie security properties when touching authentication.
- Validate and constrain inputs; encode output for its context. Avoid unsafe HTML. If JSON-LD or other inline script content is rendered, serialize it safely and prevent user-controlled script injection.
- Verify third-party webhook signatures against the raw request body before processing. Preserve idempotency for payment event handling.
- Use secure, HttpOnly, SameSite, and appropriate Secure cookie settings for authentication/session cookies. Review CSRF exposure when changing cookie-authenticated mutations.
- Do not trust client-side authentication, hidden UI, or middleware alone as authorization. Middleware may route or filter requests; protected handlers must still enforce access.
- Avoid leaking secrets, personal data, stack traces, or sensitive vendor responses through logs and client error messages.
- Review security headers, image remote patterns, redirects, and any `dangerouslySetInnerHTML` use when modifying their owning code.