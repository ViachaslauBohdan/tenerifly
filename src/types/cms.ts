import type { CmsTextFields } from "./locale";

export type CmsLocalizedRow = CmsTextFields & {
  documentId?: string | null;
  id?: number | string;
  [key: string]: unknown;
};

export type CmsDocument = CmsLocalizedRow;
