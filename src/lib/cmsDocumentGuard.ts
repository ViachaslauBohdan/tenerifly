/**
 * Minimal runtime check before a Strapi document is used as a catalog model:
 * it must be an object with string `documentId` and `title` fields.
 */
export function isCatalogDocument(value: unknown): value is { documentId: string; title: string } {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return typeof record.documentId === "string" && typeof record.title === "string";
}
