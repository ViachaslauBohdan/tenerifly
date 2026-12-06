import { fetchWithCache } from "@/lib/strapi";

// Получение блогов
export async function getAllBlogs() {
  return fetchWithCache(
    "/blog-posts?populate=*&pagination[pageSize]=100",
    "all-blogs"
  );
}

// Получение блога по ID
export async function getBlogById(id: string) {
  const blog = await fetchWithCache(
    `/blog-posts/${id}?populate=*`,
    `blog-${id}`
  );

  // Изображения загружаются динамически, без предзагрузки в SSG

  return blog;
}

// Получение всех ID блогов для генерации статических путей
export async function getAllBlogIds() {
  return fetchWithCache(
    "/blog-posts?fields=id&pagination[pageSize]=1000",
    "blog-ids"
  );
}
