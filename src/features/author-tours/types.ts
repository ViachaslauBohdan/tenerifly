export type AuthorTour = {
  id: string;
  days: number;
  priceEur: number;
  title: string;
  summary: string;
  highlights: string[];
  program: string[];
  included: string[];
  excluded: string[];
};

export type AuthorTourUi = {
  sectionTitle: string;
  sectionSubtitle: string;
  backLabel: string;
  perPerson: string;
  includedLabel: string;
  excludedLabel: string;
  programLabel: string;
  placesNote: string;
  priceNote: string;
};

export type Bundle = { ui: AuthorTourUi; tours: AuthorTour[] };
