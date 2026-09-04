export const SUPPORTED_LOCALES = ["tr", "en", "ar"] as const

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

export interface SearchTranslation {
  title: string
  category: string
  materials: readonly string[]
}

export interface LocalizedSearchProduct {
  id: string
  translations: Partial<Record<SupportedLocale, SearchTranslation>>
}

const TURKISH_ASCII_EQUIVALENTS: Readonly<Record<string, string>> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
}

/** Normalizes casing and Turkish diacritics for locale-aware matching. */
export function normalizeTurkishDiacritics(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase("tr-TR")
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .replace(
      /[çğıöşü]/g,
      (character) => TURKISH_ASCII_EQUIVALENTS[character] ?? character,
    )
}

/**
 * Searches title, category, and every material in the active locale. A missing
 * active-locale row falls back to the configured default locale so callers can
 * degrade safely while the translation validator still rejects incomplete data.
 */
export function searchLocalizedProducts<T extends LocalizedSearchProduct>(
  products: readonly T[],
  query: string,
  locale: SupportedLocale,
  defaultLocale: SupportedLocale = "tr",
): T[] {
  const normalizedQuery = normalizeTurkishDiacritics(query)

  if (normalizedQuery.length === 0) {
    return []
  }

  return products.filter((product) => {
    const translation =
      product.translations[locale] ?? product.translations[defaultLocale]

    if (!translation) {
      return false
    }

    return [
      translation.title,
      translation.category,
      ...translation.materials,
    ].some((value) =>
      normalizeTurkishDiacritics(value).includes(normalizedQuery),
    )
  })
}
