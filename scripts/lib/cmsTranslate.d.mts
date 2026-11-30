export function translateText(
  text: string,
  targetLocale: string,
  sourceLocale?: string,
  options?: { delayMs?: number }
): Promise<string>;