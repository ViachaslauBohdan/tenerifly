import type { BlogPageCopy } from "@/features/blog/types";

export function getCategoryText(category: string | null, t: BlogPageCopy) {
  if (!category) return t.noCategory;

  const lowerCategory = category.toLowerCase();
  return t.categories[lowerCategory as keyof typeof t.categories] || category;
}

export function formatDate(dateString: string, language: string) {
  return new Date(dateString).toLocaleDateString(language, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function getImageUrl(imageUrl: string) {
  if (imageUrl.startsWith("http")) {
    return imageUrl;
  }
  const apiUrl =
    process.env.NEXT_PUBLIC_STRAPI_API_URL ||
    "https://tenerifly-strapi-production.up.railway.app";
  return `${apiUrl}${imageUrl}`;
}
