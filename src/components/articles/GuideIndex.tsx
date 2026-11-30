import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/types/locale";

export type GuideIndexItem = {
  slug: string;
  title: string;
  excerpt: string;
  minutes: number;
  readingSuffix: string;
  image: string;
  imageAlt: string;
  href: string;
};

type GuideIndexProps = {
  locale: Locale;
  heading: string;
  intro: string;
  homeLabel: string;
  guidesLabel: string;
  items: GuideIndexItem[];
};

export function GuideIndex({
  locale,
  heading,
  intro,
  homeLabel,
  guidesLabel,
  items,
}: GuideIndexProps) {
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600">
        <ol className="flex flex-wrap gap-x-2">
          <li>
            <Link
              href={`/${locale}`}
              className="font-medium text-sky-900 underline decoration-sky-200 underline-offset-4"
            >
              {homeLabel}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-gray-800">{guidesLabel}</li>
        </ol>
      </nav>
      <h1 className="text-4xl font-semibold tracking-tight text-gray-950">
        {heading}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-gray-700">{intro}</p>
      <ul className="mt-10 space-y-10">
        {items.map((item) => (
          <li key={item.slug}>
            <Link href={item.href} className="group block">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={1600}
                  height={900}
                  className="aspect-[2/1] w-full object-cover"
                  sizes="(max-width: 768px) 100vw, 760px"
                />
              ) : null}
              <h2 className="mt-4 text-2xl font-semibold text-gray-950 group-hover:underline">
                {item.title}
              </h2>
              <p className="mt-2 text-gray-700">{item.excerpt}</p>
              <p className="mt-2 text-sm text-gray-500">
                {item.minutes} {item.readingSuffix}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
