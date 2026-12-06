/**
 * Headers for client-side Strapi fallback requests. Uses the legacy public
 * token variable; see .claude/rules/security.md before extending its use.
 */
export function strapiBrowserHeaders() {
  const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}
