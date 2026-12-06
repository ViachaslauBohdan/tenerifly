import type { Locale } from "@/types/locale";
import { CMS_CACHE_TAGS } from "@/lib/cmsCache";
import {
  API_URL,
  fetchCacheOptions,
  getAuthHeaders,
  getCmsDocumentById,
} from "@/lib/strapi";
import { localizeTransfer } from "./lib/transfers";
import type { Transfer } from "./types";

export async function fetchTransfersQuiet(endpoint: string) {
  const response = await fetch(`${API_URL}/api${endpoint}`, {
    headers: getAuthHeaders(),
    next: fetchCacheOptions([CMS_CACHE_TAGS.transfers, CMS_CACHE_TAGS.home]),
  });

  if (!response.ok) {
    throw new Error(`Transfers API error (${response.status}) for ${endpoint}`);
  }

  const data = await response.json();
  return data.data || data;
}

export async function getAllTransfers() {
  try {
    const transfers = await fetchTransfersQuiet(
      "/transfers?populate=*&pagination[pageSize]=100"
    );
    return Array.isArray(transfers) ? transfers : [];
  } catch (error) {
    return [];
  }
}

export async function getTransferById(
  id: string,
  locale?: Locale | string
): Promise<Transfer> {
  const transfer = await getCmsDocumentById("transfers", id, locale, [
    CMS_CACHE_TAGS.transfers,
    CMS_CACHE_TAGS.home,
  ]);
  if (!transfer) {
    throw new Error(`Transfer not found: ${id}`);
  }
  return localizeTransfer(transfer as Transfer, locale || "en");
}

export async function getAllTransferIds() {
  try {
    const transfers = await fetchTransfersQuiet(
      "/transfers?fields=id&pagination[pageSize]=1000"
    );
    if (Array.isArray(transfers)) return transfers;
  } catch (error) {
    // Ignore and return empty list below.
  }
  return [];
}
