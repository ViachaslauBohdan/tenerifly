import { type Locale } from "@/types/locale";
import { type ArticleLink } from "@/features/blog/types";
import Link from "next/link";
import { localeHref } from "@/features/blog/lib/articleMetadata";

export function ArticleTextLink({
  locale,
  link,
  className,
}: {
  locale: Locale;
  link: ArticleLink;
  className: string;
}) {
  if (link.external) {
    return (
      <a
        href={link.href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link href={localeHref(locale, link.href)} className={className}>
      {link.label}
    </Link>
  );
}
