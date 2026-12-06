---
paths:
  - "src/app/**/*.tsx"
  - "src/app/**/*.ts"
  - "src/components/**/*.tsx"
  - "src/features/**/*.tsx"
---

# SEO and Accessibility

The project already uses the Next.js Metadata API and shared SEO helpers in `src/lib/seo.ts`, plus localized routes and sitemap/robots handlers. Extend those systems rather than creating duplicate metadata logic.

- Provide route-appropriate titles, descriptions, canonical URLs, language alternates, Open Graph data, and robots directives through metadata exports or `generateMetadata` as appropriate.
- Keep metadata consistent with the actual localized page and canonical URL. Avoid duplicate or contradictory metadata between layouts and pages.
- Preserve the existing sitemap, robots, and structured-data conventions. Structured data must accurately describe visible page content and safely serialize user-controlled values.
- Use semantic landmarks, headings in a logical order, labels, accessible names, and descriptive alternative text. Use empty `alt` only for decorative images.
- Ensure keyboard operation, visible focus, sufficient contrast, and understandable validation/error announcements for interactive flows.
- Prefer native HTML controls and links. Do not use a clickable non-interactive element where a button or anchor is appropriate.
- Avoid accessibility regressions in dialogs, menus, carousels, maps, and dynamic content; test keyboard and assistive-technology states when relevant.