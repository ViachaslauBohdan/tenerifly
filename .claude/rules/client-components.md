---
paths:
  - "src/**/*.tsx"
---

# Client Components

Use the `"use client"` directive only for a module that needs state, effects, event handlers, context, or browser APIs. Keep the boundary as low in the component tree as practical.

- Prefer a small interactive leaf within a Server Component page over making a route subtree client-rendered.
- Compose server-rendered children through props/slots when that keeps data fetching and non-interactive UI on the server.
- Treat every prop received from the server and every browser/request value as untrusted input where it crosses a trust boundary. Server-to-client props must be serializable.
- Never import server-only modules, secrets, privileged API clients, or server environment variables into a client module.
- Keep client state limited to UI interaction. Do not mirror server data into client state unless there is a specific synchronization and freshness strategy.
- Avoid Effects for derived state, event-driven work, or data that can be loaded by the server component or existing route/service architecture.