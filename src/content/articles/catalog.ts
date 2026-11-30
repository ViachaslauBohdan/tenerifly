import { BEST_THINGS_IMAGES } from "@/content/articles/images";
import { registerArticle } from "@/content/articles/registry";
import { de } from "@/content/articles/best-things-to-do-in-tenerife/de";
import { en } from "@/content/articles/best-things-to-do-in-tenerife/en";
import { es } from "@/content/articles/best-things-to-do-in-tenerife/es";
import { fr } from "@/content/articles/best-things-to-do-in-tenerife/fr";
import { pl } from "@/content/articles/best-things-to-do-in-tenerife/pl";
import { ru } from "@/content/articles/best-things-to-do-in-tenerife/ru";
import { ua } from "@/content/articles/best-things-to-do-in-tenerife/ua";

export const GUIDE_SLUG = "best-things-to-do-in-tenerife";

registerArticle({
  slug: GUIDE_SLUG,
  publishedAt: "2026-11-21",
  hero: "teide",
  images: BEST_THINGS_IMAGES,
  copies: { en, ru, ua, pl, de, es, fr },
});

export {
  articleReadingMinutes,
  articleSchemaLanguage,
  getArticle,
  getArticleCopy,
  isSiteLocale,
  listArticleSlugs,
  listArticles,
} from "@/content/articles/registry";
