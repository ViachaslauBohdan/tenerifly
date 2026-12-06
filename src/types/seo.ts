export type BreadcrumbSegment =
  | { kind: "home" }
  | { kind: "apartments" }
  | { kind: "tours" }
  | { kind: "cars" }
  | { kind: "blog" }
  | { kind: "named"; name: string; path: string };

export type PageSeo = {
  title: string;
  description: string;
  keywords: string[];
};
