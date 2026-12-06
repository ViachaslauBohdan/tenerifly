
export type PropertyImportIssue = {
  index: number;
  path: string;
  message: string;
};

export type PropertyDraft = Record<string, unknown>;

export type PropertyImportPreview = {
  ok: boolean;
  issues: PropertyImportIssue[];
  properties: PropertyDraft[];
};

export type PropertyJsonFileIssue = {
  name: string;
  message: string;
};

export type PropertyLocaleError = {
  locale: string;
  error: string;
};

export type PropertyImportRow = {
  index: number;
  title: string;
  slug: string;
  status: "created" | "skipped" | "failed";
  detail: string;
  localeErrors?: PropertyLocaleError[];
};

export type PropertyImportOutcome =
  | { ok: false; issues: PropertyImportIssue[]; results: [] }
  | { ok: true; issues: []; results: PropertyImportRow[] };

export type CreateOptions = {
  apiUrl: string;
  token: string;
  fetchImpl?: typeof fetch;
};

export type LocaleWriteResult = {
  locale?: string;
  status?: string;
  error?: string;
};

export type LocalizationReport = {
  text: string;
  errors: PropertyLocaleError[];
};
