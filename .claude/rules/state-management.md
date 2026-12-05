---
paths:
  - "src/**/*.tsx"
  - "src/hooks/**/*.ts"
---

# State Management

No Redux, RTK, Zustand, or other global state library is declared. Use React state, existing Context providers, URL state, or server-owned data according to scope; do not add a store without a demonstrated cross-feature requirement.

- Keep transient UI state local and colocated with the component or focused hook that owns it.
- Prefer Server Components and existing services for server-owned data. Avoid copying fetched data into global or local client state without a clear edit, optimistic update, or refresh lifecycle.
- Keep shareable filters, pagination, sorting, and navigation state in the URL when consistent with existing behavior. Follow `useFilterSync` and existing locale/search parameter utilities.
- Store only source-of-truth values. Compute derived values from props/state and avoid duplicated state that can drift.
- Use Context only for values genuinely shared by a subtree and changing at a suitable frequency. Do not use it as an unstructured global store.
- When reducers are warranted, keep them pure and updates immutable. Use selectors/derived functions rather than maintaining redundant computed state.
- Keep form state and server state separate, model loading/error/empty states explicitly, and preserve predictable one-way data flow.